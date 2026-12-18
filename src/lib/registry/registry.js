// The apps list, kept in a D1 database (see migrations/). Every function takes the database, so tests can pass their own.
//
//   list(db)                     the listed apps, newest version of each
//   app(db, id)                  one app with all its versions
//   index(db, origin)            apps-index.json as Sqiril reads it: each download address is on this site (/apps/download/<id>-<version>.zip),
//                                because Sqiril only downloads from the host that serves the list; that address redirects to the GitHub release
//   download(db, file)           where /apps/download/<file> sends the browser, and counts the download
//   publish(db, claims, entry)   adds a version, after checking who sends it and that the zip is what the entry says
import { unzipSync } from 'fflate';
import { HttpError } from './errors.js';

export const LIMITS = { zip: 5 * 1024 * 1024, icon: 64 * 1024 };
export const ID_RE = /^[a-z0-9][a-z0-9-]{0,24}$/;
export const VERSION_RE = /^\d{1,4}\.\d{1,4}\.\d{1,4}(?:[-+][\w.]{1,20})?$/;
const ICON_RE = /^data:image\/(svg\+xml|png);base64,[A-Za-z0-9+/=]*$/;
const FILE_RE = /^([a-z0-9][a-z0-9-]{0,24}?)-(\d{1,4}\.\d{1,4}\.\d{1,4}(?:[-+][\w.]{1,20})?)\.zip$/;
const cut = (s, n) => { s = String(s ?? '').replace(/\s+/g, ' ').trim(); return s.length > n ? `${s.slice(0, n - 1)}…` : s; };

/** -1, 0 or 1. A version with a pre-release part (1.2.0-beta.1) comes before the same version without one. */
export function compareVersions(a, b) {
  const [ma, pa = ''] = String(a).split(/[-+]/, 2), [mb, pb = ''] = String(b).split(/[-+]/, 2);
  const x = ma.split('.').map(Number), y = mb.split('.').map(Number);
  for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] < y[i] ? -1 : 1;
  if (pa === pb) return 0;
  if (!pa) return 1;
  if (!pb) return -1;
  return pa < pb ? -1 : 1;
}

const summary = (r) => ({ id: r.id, name: r.name, version: r.latest, description: r.description, author: r.author, license: r.license, homepage: r.homepage, icon: r.icon, repo: r.repo, downloads: r.downloads, updatedAt: r.updated_at });

export async function list(db) {
  const { results } = await db.prepare('SELECT * FROM apps WHERE listed = 1 ORDER BY name COLLATE NOCASE').all();
  return results.map(summary);
}

export async function app(db, id) {
  const row = await db.prepare('SELECT * FROM apps WHERE id = ? AND listed = 1').bind(String(id)).first();
  if (!row) throw new HttpError(404, 'There is no app with that id on the list.');
  const { results } = await db.prepare('SELECT version, sha256, size, min_sqiril, tag, yanked, published_at FROM versions WHERE app_id = ?').bind(row.id).all();
  const versions = results.map((v) => ({ version: v.version, sha256: v.sha256, size: v.size, minSqirilVersion: v.min_sqiril, tag: v.tag, withdrawn: !!v.yanked, publishedAt: v.published_at }))
    .sort((a, b) => compareVersions(b.version, a.version));
  return { ...summary(row), versions };
}

export async function index(db, origin) {
  const { results } = await db.prepare(`SELECT a.*, v.sha256, v.size, v.min_sqiril FROM apps a JOIN versions v ON v.app_id = a.id AND v.version = a.latest
    WHERE a.listed = 1 AND v.yanked = 0 ORDER BY a.name COLLATE NOCASE`).all();
  return {
    about: 'The Sqiril Copilot apps list. Each app is built and released in its own GitHub repo; its release workflow publishes it here.',
    apps: results.map((r) => ({
      id: r.id, name: r.name, version: r.latest, description: r.description, author: r.author, license: r.license, homepage: r.homepage,
      minSqirilVersion: r.min_sqiril, icon: r.icon, url: `${origin}/apps/download/${r.id}-${r.latest}.zip`, sha256: r.sha256, size: r.size,
    })),
  };
}

export async function download(db, file) {
  const m = FILE_RE.exec(String(file));
  if (!m) throw new HttpError(404, 'No such download.');
  const v = await db.prepare('SELECT v.source_url FROM versions v JOIN apps a ON a.id = v.app_id WHERE v.app_id = ? AND v.version = ? AND v.yanked = 0 AND a.listed = 1').bind(m[1], m[2]).first();
  if (!v) throw new HttpError(404, 'No such download.');
  await db.prepare('UPDATE apps SET downloads = downloads + 1 WHERE id = ?').bind(m[1]).run();
  return v.source_url;
}

/** The bytes of a response, up to `max`. */
async function readLimited(res, max, what) {
  if (Number(res.headers.get('content-length') || 0) > max) throw new HttpError(422, `${what} is larger than ${max / 1024 / 1024} MB.`);
  const reader = res.body.getReader(), parts = []; let n = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    n += value.length;
    if (n > max) { await reader.cancel(); throw new HttpError(422, `${what} is larger than ${max / 1024 / 1024} MB.`); }
    parts.push(value);
  }
  const out = new Uint8Array(n); let at = 0;
  for (const p of parts) { out.set(p, at); at += p.length; }
  return out;
}
const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');

/**
 * Adds a version from a release workflow. `claims` come from its verified GitHub token; `entry` is the release's index-entry.json.
 * The repo must be on the publishers list and own the app id (or be the first to use it), the tag must be the one the token was made for,
 * the zip must be on that repo's release for that tag, and the downloaded zip must match the entry's SHA-256 and size and carry an app.json
 * with the same id and version. Publishing the same version again with the same zip changes nothing; with another zip it is refused.
 */
export async function publish(db, claims, entry, { fetcher = fetch } = {}) {
  const repo = String(claims.repository).toLowerCase();
  if (!(await db.prepare('SELECT repo FROM publishers WHERE repo = ?').bind(repo).first())) throw new HttpError(403, `${claims.repository} is not on the list of repos that may publish apps. Ask the Sqiril maintainers to add it.`);
  const ref = String(claims.ref ?? '');
  if (!ref.startsWith('refs/tags/')) throw new HttpError(403, 'Apps are published from a tag\'s release workflow, not from a branch.');
  const tag = ref.slice('refs/tags/'.length);

  const e = entry && typeof entry === 'object' ? entry : {};
  const id = String(e.id ?? ''), version = String(e.version ?? '');
  if (!ID_RE.test(id)) throw new HttpError(422, 'The entry\'s id must be lower-case letters, digits and dashes (at most 25).');
  if (!VERSION_RE.test(version)) throw new HttpError(422, 'The entry\'s version must look like 1.2.3.');
  const sha256 = String(e.sha256 ?? '').toLowerCase();
  if (!/^[0-9a-f]{64}$/.test(sha256)) throw new HttpError(422, 'The entry needs the zip\'s SHA-256.');
  const size = Number(e.size);
  if (!Number.isInteger(size) || size <= 0 || size > LIMITS.zip) throw new HttpError(422, `The entry's size must be the zip's size, at most ${LIMITS.zip / 1024 / 1024} MB.`);
  const icon = String(e.icon ?? '');
  if (icon && (!ICON_RE.test(icon) || icon.length > LIMITS.icon)) throw new HttpError(422, 'The icon must be an SVG or PNG data address under 64 KB.');
  const homepage = String(e.homepage ?? '').trim();
  const minSqiril = VERSION_RE.test(String(e.minSqirilVersion ?? '')) ? String(e.minSqirilVersion) : '';
  const prefix = `https://github.com/${claims.repository}/releases/download/${tag}/`;
  const source = String(e.url ?? '');
  if (!source.startsWith(prefix) || !/^[\w.-]+\.zip$/.test(source.slice(prefix.length))) throw new HttpError(422, `The zip must be on this repo's release for ${tag}: ${prefix}<name>.zip`);

  const owner = await db.prepare('SELECT repo, latest FROM apps WHERE id = ?').bind(id).first();
  if (owner && owner.repo !== repo) throw new HttpError(403, `The id "${id}" belongs to another repo.`);
  const same = await db.prepare('SELECT sha256 FROM versions WHERE app_id = ? AND version = ?').bind(id, version).first();
  if (same) {
    if (same.sha256 === sha256) return { id, version, latest: owner?.latest ?? version, unchanged: true };
    throw new HttpError(409, `${id} ${version} is already published with another zip. Versions never change: publish a new version.`);
  }

  const res = await fetcher(source, { redirect: 'follow', headers: { 'user-agent': 'sqiril-apps-list' } });
  if (!res.ok) throw new HttpError(422, `The zip could not be downloaded from the release (${res.status}).`);
  const zip = await readLimited(res, LIMITS.zip, 'The zip');
  if (zip.length !== size) throw new HttpError(422, `The zip is ${zip.length} bytes, but the entry says ${size}.`);
  if (hex(await crypto.subtle.digest('SHA-256', zip)) !== sha256) throw new HttpError(422, 'The zip does not match the entry\'s SHA-256.');
  let manifest;
  try {
    const files = unzipSync(zip, { filter: (f) => f.name === 'app.json' });
    manifest = JSON.parse(new TextDecoder().decode(files['app.json']));
  } catch { throw new HttpError(422, 'The zip has no readable app.json at its top.'); }
  if (manifest?.id !== id || manifest?.version !== version) throw new HttpError(422, `The zip's app.json says ${manifest?.id} ${manifest?.version}, not ${id} ${version}.`);

  const latest = !owner || compareVersions(version, owner.latest) > 0 ? version : owner.latest;
  const fields = [cut(e.name, 60) || id, cut(e.description, 300), cut(e.author, 60), cut(e.license, 40), /^https:\/\/[^\s"'<>]{3,200}$/.test(homepage) ? homepage : '', icon];
  const write = latest === version
    ? db.prepare(`INSERT INTO apps (id, repo, name, description, author, license, homepage, icon, latest) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON CONFLICT (id) DO UPDATE SET name = excluded.name, description = excluded.description, author = excluded.author, license = excluded.license,
        homepage = excluded.homepage, icon = excluded.icon, latest = excluded.latest, updated_at = datetime('now')`).bind(id, repo, ...fields, version)
    : db.prepare('UPDATE apps SET updated_at = datetime(\'now\') WHERE id = ?').bind(id);
  await db.batch([
    write,
    db.prepare('INSERT INTO versions (app_id, version, source_url, sha256, size, min_sqiril, tag, run_id) VALUES (?, ?, ?, ?, ?, ?, ?, ?)')
      .bind(id, version, source, sha256, size, minSqiril, tag, String(claims.run_id ?? '')),
  ]);
  return { id, version, latest, unchanged: false };
}
