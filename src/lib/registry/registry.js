// The Sqiril catalog, kept in a D1 database (see migrations/): apps, site guides and MCP servers. Every function takes the database, so tests
// can pass their own.
//
//   list(db, kind)                  the listed items of one kind, newest version of each
//   item(db, kind, id)              one item with all its versions
//   index(db, kind, origin)         the list Sqiril reads (/apps-index.json, /guides-index.json, /mcp-servers-index.json; /plugins-index.json is the older name of the last, still answered). Each download address
//                                   is on this site (/download/<kind>/<id>-<version>.zip), because Sqiril only downloads from the host that
//                                   serves the list; that address redirects to the item's GitHub release
//   download(db, kind, file)        where /download/<kind>/<file> sends the browser, and counts the download
//   publish(db, claims, entry)      adds a version, after checking who sends it and that the zip is what the entry says
import { unzipSync } from 'fflate';
import { HttpError } from './errors.js';

export const LIMITS = { zip: 5 * 1024 * 1024, icon: 64 * 1024 };
export const VERSION_RE = /^\d{1,4}\.\d{1,4}\.\d{1,4}(?:[-+][\w.]{1,20})?$/;
const ICON_RE = /^data:image\/(svg\+xml|png);base64,[A-Za-z0-9+/=]*$/;
const cut = (s, n) => { s = String(s ?? '').replace(/\s+/g, ' ').trim(); return s.length > n ? `${s.slice(0, n - 1)}…` : s; };
const readJson = (files, name) => { try { return JSON.parse(new TextDecoder().decode(files[name])); } catch { return null; } };

/**
 * The kinds of item, and what each one's zip must hold. `files` are the zip entries the check needs; `check` throws a plain sentence when
 * the zip is not the item the entry names.
 *   app      a program Sqiril runs in its sandbox: app.json with the same id and version (see the developer guide)
 *   guide    a site guide, as Sqiril keeps one per website: site.json whose id is the site (example.com) and a GUIDE.md
 *   plugin   a ready-made MCP server for Sqiril to connect to: mcp-server.json with the same id and version, and either an https `url` or a `command`.
 *            Its public names are "mcp-server" and "mcp-servers"; "plugin" is only the key the database and the code keep.
 */
export const KINDS = {
  app: {
    plural: 'apps', label: 'app', idRe: /^[a-z0-9][a-z0-9-]{0,24}$/, files: ['app.json'],
    check(files, id, version) {
      const m = readJson(files, 'app.json');
      if (!m) return 'The zip has no readable app.json at its top.';
      if (m.id !== id || m.version !== version) return `The zip's app.json says ${m.id} ${m.version}, not ${id} ${version}.`;
      return '';
    },
  },
  guide: {
    plural: 'guides', label: 'guide', idRe: /^[a-z0-9][a-z0-9.-]{0,63}$/, files: ['site.json', 'GUIDE.md'],
    check(files, id, version) {
      const m = readJson(files, 'site.json');
      if (!m) return 'The zip has no readable site.json at its top.';
      if (String(m.id ?? '').toLowerCase() !== id) return `The zip's site.json is for ${m.id}, not ${id}.`;
      if (m.version !== undefined && m.version !== version) return `The zip's site.json says version ${m.version}, not ${version}.`;
      if (!files['GUIDE.md']?.length) return 'The zip has no GUIDE.md at its top.';
      return '';
    },
  },
  plugin: {
    plural: 'mcp-servers', label: 'MCP server', idRe: /^[a-z0-9][a-z0-9-]{0,24}$/, files: ['mcp-server.json'],
    check(files, id, version) {
      const m = readJson(files, 'mcp-server.json');
      if (!m) return 'The zip has no readable mcp-server.json at its top.';
      if (m.id !== id || m.version !== version) return `The zip's mcp-server.json says ${m.id} ${m.version}, not ${id} ${version}.`;
      const s = m.server ?? {};
      const url = typeof s.url === 'string' && /^https:\/\/[^\s"'<>]+$/.test(s.url), command = typeof s.command === 'string' && s.command.trim();
      if (!!url === !!command) return 'mcp-server.json\'s "server" needs either an https "url" or a "command", not both.';
      return '';
    },
  },
};
/** Older and public names for a kind: "plugins" is the name older Sqiril builds ask for, "mcp-server" is what a maker writes in index-entry.json. */
const ALIASES = { plugins: 'plugin', 'mcp-server': 'plugin' };
/** The kind a path names: "apps", "app", "guides"… → its key; throws 404 for anything else. */
export function kindOf(word) {
  const w = String(word ?? '').toLowerCase();
  const k = Object.keys(KINDS).find((key) => key === w || KINDS[key].plural === w) || ALIASES[w];
  if (!k) throw new HttpError(404, 'There is no such kind of item. The catalog has apps, guides and mcp-servers.');
  return k;
}

/**
 * -1, 0 or 1. A version with a pre-release part (1.2.0-beta.1) comes before the same version without one. Pre-release parts compare dot by dot:
 * numbers as numbers (beta.10 is after beta.9), a number before a word, and the shorter one first when the rest is equal. Build text after "+" is ignored.
 */
export function compareVersions(a, b) {
  const split = (v) => { const [core, ...rest] = String(v).split('+')[0].split('-'); return [core.split('.').map(Number), rest.join('-')]; };
  const [x, pa] = split(a), [y, pb] = split(b);
  for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] < y[i] ? -1 : 1;
  if (pa === pb) return 0;
  if (!pa) return 1;
  if (!pb) return -1;
  const ia = pa.split('.'), ib = pb.split('.');
  for (let i = 0; i < Math.max(ia.length, ib.length); i++) {
    if (ia[i] === undefined) return -1;
    if (ib[i] === undefined) return 1;
    if (ia[i] === ib[i]) continue;
    const na = /^\d+$/.test(ia[i]), nb = /^\d+$/.test(ib[i]);
    if (na && nb) return Number(ia[i]) < Number(ib[i]) ? -1 : 1;
    if (na !== nb) return na ? -1 : 1;
    return ia[i] < ib[i] ? -1 : 1;
  }
  return 0;
}

const summary = (r) => ({ kind: r.kind, id: r.id, name: r.name, version: r.status === 'soon' ? '' : r.latest, status: r.status ?? 'released', toolsOnly: !!r.tools_only, description: r.description, author: r.author, license: r.license, homepage: r.homepage, icon: r.icon, repo: r.repo, downloads: r.downloads, updatedAt: r.updated_at });

export async function list(db, kind) {
  const { results } = await db.prepare('SELECT * FROM items WHERE kind = ? AND listed = 1 ORDER BY name COLLATE NOCASE').bind(kind).all();
  return results.map(summary);
}

export async function item(db, kind, id) {
  const row = await db.prepare('SELECT * FROM items WHERE kind = ? AND id = ? AND listed = 1').bind(kind, String(id)).first();
  if (!row) throw new HttpError(404, `There is no ${KINDS[kind].label} with that id in the catalog.`);
  const { results } = await db.prepare('SELECT version, sha256, size, min_sqiril, tag, yanked, published_at FROM versions WHERE kind = ? AND item_id = ?').bind(kind, row.id).all();
  const versions = results.map((v) => ({ version: v.version, sha256: v.sha256, size: v.size, minSqirilVersion: v.min_sqiril, tag: v.tag, withdrawn: !!v.yanked, publishedAt: v.published_at }))
    .sort((a, b) => compareVersions(b.version, a.version));
  return { ...summary(row), versions };
}

export async function index(db, kind, origin, key = KINDS[kind].plural) {
  // An item with a `server` (an MCP server that is only a pointer) needs no version row; any other item is listed through its newest version's zip.
  const { results } = await db.prepare(`SELECT i.*, v.sha256, v.size, v.min_sqiril FROM items i LEFT JOIN versions v ON v.kind = i.kind AND v.item_id = i.id AND v.version = i.latest
    WHERE i.kind = ? AND i.listed = 1 AND i.status = 'released' AND ((i.server <> '' AND v.version IS NULL) OR v.yanked = 0) ORDER BY i.name COLLATE NOCASE`).bind(kind).all();
  const soon = await db.prepare("SELECT * FROM items WHERE kind = ? AND listed = 1 AND status = 'soon' ORDER BY name COLLATE NOCASE").bind(kind).all();
  return {
    about: `The Sqiril ${KINDS[kind].plural}. Apps and guides are built and released in their own GitHub repos; a release workflow publishes each here. An MCP server may be only a pointer, listed with its server.`,
    [key]: results.map((r) => ({
      kind: r.kind, id: r.id, name: r.name, version: r.latest, description: r.description, author: r.author, license: r.license, homepage: r.homepage,
      minSqirilVersion: r.min_sqiril ?? '', icon: r.icon,
      // a pointer carries what it points at; everything else is a zip with its fingerprint
      ...(r.server && r.sha256 === null ? { server: JSON.parse(r.server) } : { url: `${origin}/download/${KINDS[kind].plural}/${r.id}-${r.latest}.zip`, sha256: r.sha256, size: r.size }),
      ...(r.tools_only ? { toolsOnly: true } : {}),
      ...(r.opens ? { opens: r.opens.split(' ') } : {}),
    })),
    // Listed but not released yet: Sqiril shows these as Coming soon. They have no download, so they are not in the list above.
    soon: soon.results.map((r) => ({ kind: r.kind, id: r.id, name: r.name, description: r.description, author: r.author, homepage: r.homepage, icon: r.icon, ...(r.opens ? { opens: r.opens.split(' ') } : {}) })),
  };
}

export async function download(db, kind, file) {
  const m = /^(.+?)-(\d{1,4}\.\d{1,4}\.\d{1,4}(?:[-+][\w.]{1,20})?)\.zip$/.exec(String(file));
  if (!m || !KINDS[kind].idRe.test(m[1])) throw new HttpError(404, 'No such download.');
  const v = await db.prepare(`SELECT v.source_url FROM versions v JOIN items i ON i.kind = v.kind AND i.id = v.item_id
    WHERE v.kind = ? AND v.item_id = ? AND v.version = ? AND v.yanked = 0 AND i.listed = 1`).bind(kind, m[1], m[2]).first();
  if (!v) throw new HttpError(404, 'No such download.');
  await db.prepare('UPDATE items SET downloads = downloads + 1 WHERE kind = ? AND id = ?').bind(kind, m[1]).run();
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
 * Adds a version from a release workflow. `claims` come from its verified GitHub token; `entry` is the release's index-entry.json, with
 * `kind` ("app" when left out). The repo must be registered as a publisher and own the item (or be the first to use its kind and id), the
 * tag must be the one the token was made for, the zip must be on that repo's release for that tag, and the downloaded zip must match the
 * entry's SHA-256 and size and hold what its kind needs (KINDS). Publishing the same version again with the same zip changes nothing;
 * with another zip it is refused.
 */
export async function publish(db, claims, entry, { fetcher = fetch } = {}) {
  const repo = String(claims.repository).toLowerCase();
  if (!(await db.prepare('SELECT repo FROM publishers WHERE repo = ?').bind(repo).first())) throw new HttpError(403, `${claims.repository} is not registered to publish. Sign in on the Account page of this site and add it.`);
  const ref = String(claims.ref ?? '');
  if (!ref.startsWith('refs/tags/')) throw new HttpError(403, 'Items are published from a tag\'s release workflow, not from a branch.');
  const tag = ref.slice('refs/tags/'.length);

  const e = entry && typeof entry === 'object' ? entry : {};
  let kind = e.kind === undefined ? 'app' : String(e.kind);
  if (!KINDS[kind] && ALIASES[kind]) kind = ALIASES[kind];
  if (!KINDS[kind]) throw new HttpError(422, 'The entry\'s kind must be "app", "guide" or "mcp-server".');
  const K = KINDS[kind];
  const id = String(e.id ?? '').toLowerCase(), version = String(e.version ?? '');
  if (!K.idRe.test(id) || id !== String(e.id)) throw new HttpError(422, kind === 'guide' ? 'A guide\'s id is its site, in lower case (example.com).' : `The entry's id must be lower-case letters, digits and dashes (at most 25).`);
  if (!VERSION_RE.test(version)) throw new HttpError(422, 'The entry\'s version must look like 1.2.3.');
  const sha256 = String(e.sha256 ?? '').toLowerCase();
  if (!/^[0-9a-f]{64}$/.test(sha256)) throw new HttpError(422, 'The entry needs the zip\'s SHA-256.');
  const size = Number(e.size);
  if (!Number.isInteger(size) || size <= 0 || size > LIMITS.zip) throw new HttpError(422, `The entry's size must be the zip's size, at most ${LIMITS.zip / 1024 / 1024} MB.`);
  const toolsOnly = e.toolsOnly === undefined ? null : e.toolsOnly ? 1 : 0; // null leaves a flag already set on the item alone
  const icon = String(e.icon ?? '');
  if (icon && (!ICON_RE.test(icon) || icon.length > LIMITS.icon)) throw new HttpError(422, 'The icon must be an SVG or PNG data address under 64 KB.');
  const homepage = String(e.homepage ?? '').trim();
  // the kinds of file the app opens, like [".xlsx"]: null (not said) leaves what the item has alone
  const opens = Array.isArray(e.opens) ? [...new Set(e.opens.map((x) => String(x).toLowerCase()).filter((x) => /^\.[a-z0-9]{1,8}$/.test(x)))].slice(0, 12).join(' ') : null;
  const minSqiril = VERSION_RE.test(String(e.minSqirilVersion ?? '')) ? String(e.minSqirilVersion) : '';
  const prefix = `https://github.com/${claims.repository}/releases/download/${tag}/`;
  const source = String(e.url ?? '');
  if (!source.startsWith(prefix) || !/^[\w.-]+\.zip$/.test(source.slice(prefix.length))) throw new HttpError(422, `The zip must be on this repo's release for ${tag}: ${prefix}<name>.zip`);

  const owner = await db.prepare('SELECT repo, latest FROM items WHERE kind = ? AND id = ?').bind(kind, id).first();
  if (owner && owner.repo !== repo) throw new HttpError(403, `The ${K.label} "${id}" belongs to another repo.`);
  const same = await db.prepare('SELECT sha256 FROM versions WHERE kind = ? AND item_id = ? AND version = ?').bind(kind, id, version).first();
  if (same) {
    if (same.sha256 === sha256) return { kind, id, version, latest: owner?.latest ?? version, unchanged: true };
    throw new HttpError(409, `${id} ${version} is already published with another zip. Versions never change: publish a new version.`);
  }

  const res = await fetcher(source, { redirect: 'follow', headers: { 'user-agent': 'sqiril-catalog' } });
  if (!res.ok) throw new HttpError(422, `The zip could not be downloaded from the release (${res.status}).`);
  const zip = await readLimited(res, LIMITS.zip, 'The zip');
  if (zip.length !== size) throw new HttpError(422, `The zip is ${zip.length} bytes, but the entry says ${size}.`);
  if (hex(await crypto.subtle.digest('SHA-256', zip)) !== sha256) throw new HttpError(422, 'The zip does not match the entry\'s SHA-256.');
  let files;
  try { files = unzipSync(zip, { filter: (f) => K.files.includes(f.name) }); } catch { throw new HttpError(422, 'The zip is not readable.'); }
  const wrong = K.check(files, id, version);
  if (wrong) throw new HttpError(422, wrong);

  const latest = !owner || compareVersions(version, owner.latest) > 0 ? version : owner.latest;
  const fields = [cut(e.name, 60) || id, cut(e.description, 300), cut(e.author, 60), cut(e.license, 40), /^https:\/\/[^\s"'<>]{3,200}$/.test(homepage) ? homepage : '', icon];
  const write = latest === version
    ? db.prepare(`INSERT INTO items (kind, id, repo, name, description, author, license, homepage, icon, latest, tools_only, opens) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, COALESCE(?11, 0), COALESCE(?12, ''))
        ON CONFLICT (kind, id) DO UPDATE SET name = excluded.name, description = excluded.description, author = excluded.author, license = excluded.license,
        homepage = excluded.homepage, icon = excluded.icon, latest = excluded.latest, status = 'released', tools_only = COALESCE(?11, items.tools_only), opens = COALESCE(?12, items.opens),
        updated_at = datetime('now')`).bind(kind, id, repo, ...fields, version, toolsOnly, opens)
    : db.prepare('UPDATE items SET updated_at = datetime(\'now\') WHERE kind = ? AND id = ?').bind(kind, id);
  await db.batch([
    write,
    db.prepare('INSERT INTO versions (kind, item_id, version, source_url, sha256, size, min_sqiril, tag, run_id) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)')
      .bind(kind, id, version, source, sha256, size, minSqiril, tag, String(claims.run_id ?? '')),
  ]);
  return { kind, id, version, latest, unchanged: false };
}
