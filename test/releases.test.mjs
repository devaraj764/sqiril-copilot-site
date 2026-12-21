// The releases of Sqiril Copilot: who may add one, what is kept, and how they are listed. Run against a real SQLite database with the D1 tables.
import test from 'node:test';
import assert from 'node:assert/strict';
import { publishRelease, listReleases, cleanGroups, RELEASE_REPO } from '../src/lib/registry/releases.js';
import { HttpError } from '../src/lib/registry/errors.js';
import { freshDb } from './lib/db.mjs';

const claims = (o = {}) => ({ repository: 'devaraj764/SqirilCopilot', ref: 'refs/tags/v0.1.0-beta.5', ...o });
const rejects = (p, status, re) => assert.rejects(p, (e) => e instanceof HttpError && e.status === status && (!re || re.test(e.message)));

test('the releases that exist already are listed, newest first, with their groups', async () => {
  const { db } = freshDb();
  const all = await listReleases(db);
  assert.deepEqual(all.map((r) => r.version), ['0.1.0-beta.4', '0.1.0-beta.1']);
  assert.ok(all[0].summary && all[0].groups.length && all[0].groups[0].items.length);
  assert.equal(all[0].date, '2026-12-21');
  assert.match(all[0].url, /releases\/tag\/v0\.1\.0-beta\.4$/);
});

test('the Sqiril Copilot repo adds a release from its tag, and the same tag again updates it instead of adding another', async () => {
  const { db } = freshDb();
  const a = await publishRelease(db, claims(), { version: '0.1.0-beta.5', date: '2026-12-30', summary: 'First', groups: [{ t: 'New', items: ['One thing'] }] });
  assert.deepEqual(a, { version: '0.1.0-beta.5', created: true });
  const b = await publishRelease(db, claims(), { version: '0.1.0-beta.5', summary: 'Second', groups: [{ t: 'New', items: ['One thing', 'Another'] }] });
  assert.deepEqual(b, { version: '0.1.0-beta.5', created: false });
  const all = await listReleases(db);
  assert.equal(all.filter((r) => r.version === '0.1.0-beta.5').length, 1);
  assert.equal(all[0].version, '0.1.0-beta.5');
  assert.equal(all[0].summary, 'Second');
  assert.equal(all[0].date, '2026-12-30', 'the date of the first publish stays');
  assert.deepEqual(all[0].groups, [{ t: 'New', items: ['One thing', 'Another'] }]);
  assert.equal(all[0].url, 'https://github.com/devaraj764/SqirilCopilot/releases/tag/v0.1.0-beta.5');
});

test('no date given means today, and a notes-less release is fine', async () => {
  const { db } = freshDb();
  await publishRelease(db, claims(), { version: '0.1.0-beta.5' }, { now: new Date('2027-01-02T10:00:00Z') });
  const r = (await listReleases(db))[0];
  assert.equal(r.date, '2027-01-02'); assert.equal(r.summary, ''); assert.deepEqual(r.groups, []);
});

test('only the Sqiril Copilot repo, only from a tag, and only for that tag\'s version', async () => {
  const { db } = freshDb();
  const ok = { version: '0.1.0-beta.5' };
  await rejects(publishRelease(db, claims({ repository: 'someone/else' }), ok), 403, /may not publish/);
  await rejects(publishRelease(db, claims({ repository: 'devaraj764/sqiril-file-tools' }), ok), 403);
  await rejects(publishRelease(db, claims({ ref: 'refs/heads/main' }), ok), 403, /tag/);
  await rejects(publishRelease(db, claims(), { version: '0.1.0-beta.6' }), 422, /must be the tag/);
  await rejects(publishRelease(db, claims(), { version: 'latest' }), 422, /look like/);
  await rejects(publishRelease(db, claims(), null), 422);
  assert.equal(RELEASE_REPO, 'devaraj764/sqirilcopilot');
  assert.equal((await listReleases(db)).length, 2, 'nothing was written');
});

test('notes are text within limits; empty groups are dropped', () => {
  assert.deepEqual(cleanGroups([{ t: 'New', items: ['a', ' ', 'b'] }, { t: 'Empty', items: [] }, { t: '', items: ['x'] }]), [{ t: 'New', items: ['a', 'b'] }]);
  assert.deepEqual(cleanGroups(undefined), []);
  assert.throws(() => cleanGroups('nope'), HttpError);
  assert.throws(() => cleanGroups([{ t: 'New', items: ['x'.repeat(501)] }]), /too long/);
  assert.throws(() => cleanGroups(Array.from({ length: 7 }, () => ({ t: 'g', items: ['i'] }))), /At most 6/);
  assert.throws(() => cleanGroups([{ t: 'New', items: Array.from({ length: 13 }, () => 'i') }]), /At most 12/);
});

test('versions sort as numbers (beta.10 after beta.9), and a hidden release is not listed', async () => {
  const { db, sqlite } = freshDb();
  for (const v of ['0.1.0-beta.9', '0.1.0-beta.10']) await publishRelease(db, claims({ ref: `refs/tags/v${v}` }), { version: v });
  assert.deepEqual((await listReleases(db)).map((r) => r.version).slice(0, 3), ['0.1.0-beta.10', '0.1.0-beta.9', '0.1.0-beta.4']);
  sqlite.prepare("UPDATE releases SET listed = 0 WHERE version = '0.1.0-beta.10'").run();
  assert.equal((await listReleases(db))[0].version, '0.1.0-beta.9');
  assert.equal((await listReleases(db, { limit: 1 })).length, 1);
});

test('a damaged row of groups still lists, without its groups', async () => {
  const { db, sqlite } = freshDb();
  sqlite.prepare("UPDATE releases SET groups = 'not json' WHERE version = '0.1.0-beta.4'").run();
  const r = (await listReleases(db))[0];
  assert.equal(r.version, '0.1.0-beta.4'); assert.deepEqual(r.groups, []);
});

test('the version comparison reads a pre-release part dot by dot', async () => {
  const { compareVersions: cv } = await import('../src/lib/registry/registry.js');
  assert.equal(cv('0.1.0-beta.10', '0.1.0-beta.9'), 1);
  assert.equal(cv('0.1.0-beta.2', '0.1.0-beta.10'), -1);
  assert.equal(cv('1.0.0-alpha', '1.0.0-alpha.1'), -1, 'the shorter one is first');
  assert.equal(cv('1.0.0-1', '1.0.0-beta'), -1, 'a number is before a word');
  assert.equal(cv('1.0.0-beta.1', '1.0.0'), -1);
  assert.equal(cv('1.0.0+build5', '1.0.0'), 0, 'build text is ignored');
  assert.equal(cv('1.0.0-beta.1+b2', '1.0.0-beta.1+b9'), 0);
  assert.equal(cv('0.10.0', '0.9.9'), 1);
});
