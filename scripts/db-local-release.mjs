// Copies a published release into the local database that `npm run dev` uses, so this computer's site lists what the live site lists
// (the live site's database is separate: a release published there is not in this one). It runs the site's own publish() on the release's
// index-entry.json and zip from GitHub, so the same checks apply (the zip must be on that repo's release, match its SHA-256 and have a valid app.json).
// The repo must already be a publisher in the local database (npm run db:local applies the migrations that register them).
// Usage: npm run db:local-release -- <owner/repo> <tag>      e.g. npm run db:local-release -- devaraj764/sqiril-sheets v0.1.0
import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { d1 } from '../test/lib/db.mjs';
import { publish } from '../src/lib/registry/registry.js';

/** Publish `repo`'s release `tag` into `db` (a D1-like handle). Returns publish()'s answer. */
export async function copyRelease({ db, repo, tag, fetcher = fetch }) {
  if (!/^[\w.-]+\/[\w.-]+$/.test(repo)) throw new Error('Give the repo as owner/name, for example devaraj764/sqiril-sheets.');
  if (!/^v\d+\.\d+\.\d+[\w.+-]*$/.test(tag)) throw new Error('Give the release tag, for example v0.1.0.');
  const res = await fetcher(`https://github.com/${repo}/releases/download/${tag}/index-entry.json`, { redirect: 'follow' });
  if (!res.ok) throw new Error(`Could not read index-entry.json from ${repo} ${tag} (${res.status}): is the release published?`);
  return publish(db, { repository: repo, ref: `refs/tags/${tag}` }, await res.json(), { fetcher });
}

if (import.meta.main) {
  const [repo, tag] = process.argv.slice(2);
  if (!repo || !tag) { console.error('Usage: npm run db:local-release -- <owner/repo> <tag>'); process.exit(1); }
  const dir = path.join(path.resolve(import.meta.dirname, '..'), '.cloudflare/state/v3/d1/miniflare-D1DatabaseObject');
  const files = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith('.sqlite') && f !== 'metadata.sqlite') : [];
  if (files.length !== 1) { console.error(files.length ? `Found ${files.length} local databases in ${dir}; expected one.` : 'No local database yet: run `npm run dev`, open /api/apps once, then `npm run db:local`.'); process.exit(1); }
  const sqlite = new DatabaseSync(path.join(dir, files[0]));
  sqlite.exec('PRAGMA busy_timeout = 5000');
  try {
    const r = await copyRelease({ db: d1(sqlite), repo, tag });
    console.log(r.unchanged ? `${r.id} ${r.version} was already in the local database.` : `${r.id} ${r.version} is in the local database (latest: ${r.latest}).`);
  } catch (e) { console.error(e.message || e); process.exit(1); }
}
