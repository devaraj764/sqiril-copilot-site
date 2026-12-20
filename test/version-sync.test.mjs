// scripts/sync-version.mjs: the version workflow's one decision.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { sync, versionOfTag } from '../scripts/sync-version.mjs';

const tmp = () => path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'ver-')), 'version.json');

test('a tag becomes a version, and anything that is not one is refused', () => {
  assert.equal(versionOfTag('v0.1.0-beta.4'), '0.1.0-beta.4');
  assert.equal(versionOfTag('1.2.3'), '1.2.3');
  assert.equal(versionOfTag(' v2.0.0 '), '2.0.0');
  for (const bad of ['', 'latest', 'v1.2', 'v1.2.3; rm -rf /', 'v1.2.3\nx', '$(whoami)', 'v1.2.3-', null, undefined]) assert.throws(() => versionOfTag(bad), /not a release version/, String(bad));
});

test('a newer release rewrites the file once; the same release changes nothing', () => {
  const f = tmp();
  fs.writeFileSync(f, '{"version": "0.1.0-beta.2"}\n');
  assert.deepEqual(sync('v0.1.0-beta.3', f), { changed: true, version: '0.1.0-beta.3', was: '0.1.0-beta.2' });
  assert.equal(fs.readFileSync(f, 'utf8'), '{"version": "0.1.0-beta.3"}\n', 'the same shape as the file always had');
  assert.equal(JSON.parse(fs.readFileSync(f, 'utf8')).version, '0.1.0-beta.3');
  assert.equal(sync('v0.1.0-beta.3', f).changed, false);
});

test('a missing or damaged file is replaced, and a refused tag writes nothing', () => {
  const f = tmp();
  assert.equal(sync('v1.0.0', f).changed, true);
  fs.writeFileSync(f, 'not json');
  assert.equal(sync('v1.0.1', f).changed, true);
  assert.equal(JSON.parse(fs.readFileSync(f, 'utf8')).version, '1.0.1');
  assert.throws(() => sync('whatever', f));
  assert.equal(JSON.parse(fs.readFileSync(f, 'utf8')).version, '1.0.1');
});
