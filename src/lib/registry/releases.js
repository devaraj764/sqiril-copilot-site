// The releases of Sqiril Copilot itself (what the Updates page lists). The release workflow of the Sqiril Copilot repo adds a row for each tag
// with POST /api/releases, proving which repo and tag it runs for with a GitHub Actions token, like an app does. Nobody else can write here.
import { HttpError } from './errors.js';
import { VERSION_RE, compareVersions } from './registry.js';

/** The one repo that may publish a release (compared in lower case). */
export const RELEASE_REPO = 'devaraj764/sqirilcopilot';

const LIMITS = { summary: 400, groups: 6, groupName: 30, items: 12, item: 500 };

const text = (v, max, what) => {
  const s = String(v ?? '').trim();
  if (s.length > max) throw new HttpError(422, `${what} is too long (at most ${max} characters).`);
  return s;
};

/** The groups of a release as stored: [{ t, items }], only text, within the limits, with empty ones dropped. */
export function cleanGroups(input) {
  if (input === undefined || input === null) return [];
  if (!Array.isArray(input)) throw new HttpError(422, 'groups must be a list of { "t": "New", "items": ["..."] }.');
  if (input.length > LIMITS.groups) throw new HttpError(422, `At most ${LIMITS.groups} groups.`);
  return input.map((g) => {
    const items = Array.isArray(g?.items) ? g.items : [];
    if (items.length > LIMITS.items) throw new HttpError(422, `At most ${LIMITS.items} items in a group.`);
    return { t: text(g?.t, LIMITS.groupName, 'A group name'), items: items.map((i) => text(i, LIMITS.item, 'An item')).filter(Boolean) };
  }).filter((g) => g.t && g.items.length);
}

/**
 * Adds (or, for the same version again, updates) a release. `claims` are the verified GitHub Actions claims. The tag must be this version,
 * on the Sqiril Copilot repo. Running the workflow twice for a tag is fine: the same version is updated, never duplicated.
 */
export async function publishRelease(db, claims, entry, { now = new Date() } = {}) {
  if (String(claims.repository).toLowerCase() !== RELEASE_REPO) throw new HttpError(403, `${claims.repository} may not publish Sqiril Copilot releases.`);
  const ref = String(claims.ref ?? '');
  if (!ref.startsWith('refs/tags/v')) throw new HttpError(403, 'A release is published from a tag\'s workflow (v1.2.3), not from a branch.');
  const e = entry && typeof entry === 'object' ? entry : {};
  const version = String(e.version ?? '');
  if (!VERSION_RE.test(version)) throw new HttpError(422, 'The version must look like 1.2.3 or 1.2.3-beta.4.');
  if (ref !== `refs/tags/v${version}`) throw new HttpError(422, `The version (${version}) must be the tag's (${ref.slice('refs/tags/'.length)}).`);
  const date = /^\d{4}-\d{2}-\d{2}$/.test(String(e.date ?? '')) ? String(e.date) : now.toISOString().slice(0, 10);
  const summary = text(e.summary, LIMITS.summary, 'The summary');
  const groups = JSON.stringify(cleanGroups(e.groups));
  const url = `https://github.com/${claims.repository}/releases/tag/v${version}`;
  const before = await db.prepare('SELECT version FROM releases WHERE version = ?').bind(version).first();
  await db.prepare(`INSERT INTO releases (version, released_at, summary, groups, url) VALUES (?, ?, ?, ?, ?)
    ON CONFLICT(version) DO UPDATE SET summary = excluded.summary, groups = excluded.groups, url = excluded.url, updated_at = datetime('now')`)
    .bind(version, date, summary, groups, url).run();
  return { version, created: !before };
}

/** The listed releases, newest first (by version, so two on one day keep their order). */
export async function listReleases(db, { limit = 50 } = {}) {
  const { results } = await db.prepare('SELECT version, released_at, summary, groups, url FROM releases WHERE listed = 1').all();
  const rows = results.map((r) => {
    let groups = [];
    try { const g = JSON.parse(r.groups); if (Array.isArray(g)) groups = g; } catch { /* a damaged row shows without its groups */ }
    return { version: r.version, date: r.released_at, summary: r.summary, groups, url: r.url };
  });
  rows.sort((a, b) => compareVersions(b.version, a.version));
  return rows.slice(0, Math.max(1, Math.min(200, Number(limit) || 50)));
}
