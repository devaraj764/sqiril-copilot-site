// Keeps content/version.json equal to the newest Sqiril Copilot release, so the home page and the install page never name an old version.
//   node scripts/sync-version.mjs v0.1.0-beta.4      the release's tag (the version workflow gets it from GitHub)
// Prints what it did. Under GitHub Actions it also writes `changed=true|false` and `version=…` to the step's outputs. A tag that is not a
// version is refused and nothing is written.
import fs from 'node:fs';
import path from 'node:path';

export const VERSION_RE = /^\d{1,4}\.\d{1,4}\.\d{1,4}(?:[-+][A-Za-z0-9.]{1,30})?$/;
const FILE = path.join(import.meta.dirname, '..', 'content', 'version.json');

/** The version a tag names ("v0.1.0" -> "0.1.0"), or throws a plain sentence. */
export function versionOfTag(tag) {
  const v = String(tag ?? '').trim().replace(/^v/, '');
  if (!VERSION_RE.test(v)) throw new Error(`"${String(tag ?? '').slice(0, 40)}" is not a release version like v1.2.3.`);
  return v;
}

/** Writes `version` to the file when it differs. Returns { changed, version, was }. */
export function sync(tag, file = FILE) {
  const version = versionOfTag(tag);
  let was = '';
  try { was = String(JSON.parse(fs.readFileSync(file, 'utf8')).version ?? ''); } catch { /* a missing or damaged file is simply replaced */ }
  if (was === version) return { changed: false, version, was };
  fs.writeFileSync(file, `${JSON.stringify({ version })}\n`.replace('{"version":', '{"version": '));
  return { changed: true, version, was };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  try {
    const r = sync(process.argv[2]);
    console.log(r.changed ? `version ${r.was || '(none)'} -> ${r.version}` : `version ${r.version} is already current`);
    if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `changed=${r.changed}\nversion=${r.version}\n`);
  } catch (e) { console.error(e.message); process.exit(1); }
}
