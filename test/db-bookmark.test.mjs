// scripts/db-bookmark.mjs: reading a Time Travel bookmark and the restore command shown with it.
import test from 'node:test';
import assert from 'node:assert/strict';
import { bookmarkOf, describe, DATABASE_ID } from '../scripts/db-bookmark.mjs';

const B = '00000085-0000024c-00004c6d-8e61117bf38d7adb71b934ebbf891683';

test('the bookmark is read from the command output, with or without text before it', () => {
  assert.equal(bookmarkOf(JSON.stringify({ bookmark: B })), B);
  assert.equal(bookmarkOf(`some notice\n${JSON.stringify({ bookmark: B }, null, 2)}\n`), B);
  for (const bad of ['', 'nope', '{}', '{"bookmark":""}', '{"bookmark":"x; rm -rf /"}', JSON.stringify({ bookmark: `${B}\nmore` }), '[1]']) assert.throws(() => bookmarkOf(bad), /did not return a database bookmark/, bad);
});

test('the lines give the bookmark and the one command that goes back to it', () => {
  const lines = describe(B, new Date('2026-12-21T10:00:00Z'));
  assert.match(lines[0], /2026-12-21T10:00:00\.000Z: 00000085/);
  assert.equal(lines[1], `To go back to this point: npx cf d1 time-travel restore ${DATABASE_ID} --bookmark ${B}`);
  assert.match(lines[2], /overwrites the database in place/);
});

test('the id here is the one package.json migrates, and the runbook and the deploy refer to what exists', async () => {
  const fs = await import('node:fs');
  const pkg = JSON.parse(fs.readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
  assert.ok(pkg.scripts['db:migrate'].includes(DATABASE_ID));
  assert.equal(pkg.scripts['db:bookmark'], 'node scripts/db-bookmark.mjs');
  assert.match(fs.readFileSync(new URL('../.github/workflows/deploy.yml', import.meta.url), 'utf8'), /npm run db:bookmark[\s\S]*npm run db:migrate/, 'the restore point is written down before the migration runs');
  assert.ok(fs.readFileSync(new URL('../docs/RUNBOOK-database.md', import.meta.url), 'utf8').includes(DATABASE_ID));
});
