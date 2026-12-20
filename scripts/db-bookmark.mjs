// Writes down where the live database is right now (a D1 Time Travel bookmark), so a bad change can be undone by going back to it.
//   npm run db:bookmark            prints the bookmark and the command that restores it
// The deploy workflow runs it just before it applies database changes and puts the answer in the run's summary. Needs the Cloudflare
// credentials in the environment (CLOUDFLARE_API_TOKEN and CLOUDFLARE_ACCOUNT_ID), like `npm run db:migrate`.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';

export const DATABASE_ID = 'c893b051-1508-4b35-9e30-10395f47f1b9'; // the same id as package.json's db:migrate
const BOOKMARK_RE = /^[0-9a-f]{8}-[0-9a-f]{8}-[0-9a-f]{8}-[0-9a-f]{32}$/;

/** The bookmark in what `cf d1 time-travel get-bookmark` printed, or throws a plain sentence. */
export function bookmarkOf(output) {
  let b = '';
  try { b = String(JSON.parse(String(output).slice(String(output).indexOf('{'))).bookmark ?? ''); } catch { /* not JSON */ }
  if (!BOOKMARK_RE.test(b)) throw new Error('Cloudflare did not return a database bookmark, so no restore point was written down.');
  return b;
}

/** The lines to show: where the database is, and the one command that goes back to it. */
export function describe(bookmark, when = new Date()) {
  return [
    `Live database bookmark at ${when.toISOString()}: ${bookmark}`,
    `To go back to this point: npx cf d1 time-travel restore ${DATABASE_ID} --bookmark ${bookmark}`,
    'A restore overwrites the database in place, everything written since included. See docs/RUNBOOK-database.md.',
  ];
}

if (import.meta.url === `file://${process.argv[1]}`) {
  try {
    const out = execFileSync('npx', ['--no-install', 'cf', 'd1', 'time-travel', 'get-bookmark', DATABASE_ID], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'] });
    const lines = describe(bookmarkOf(out));
    console.log(lines.join('\n'));
    if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, `### Database restore point\n\n${lines.map((l) => `- ${l}`).join('\n')}\n`);
  } catch (e) { console.error(e.message); process.exit(1); }
}
