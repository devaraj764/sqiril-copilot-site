// The feed: the fixed part from src/data/feed.json, and the withdrawn versions from the database.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { feed } from '../src/lib/registry/feed.js';
import { freshDb } from './lib/db.mjs';

const fixed = JSON.parse(fs.readFileSync(new URL('../src/data/feed.json', import.meta.url), 'utf8'));

test('the fixed feed file is well formed: heads-ups name their hosts and use https links, and there are example requests', () => {
  assert.equal(fixed.version, 1);
  assert.ok(fixed.headsUp.length >= 4);
  for (const h of fixed.headsUp) {
    assert.ok(h.name && h.note && h.hosts.length, h.name);
    assert.ok(h.hosts.every((x) => /^[a-z0-9.-]+$/.test(x)), `${h.name}: hosts are bare domain names`);
    assert.ok(!h.url || /^https:\/\//.test(h.url), `${h.name}: an https link`);
  }
  assert.ok(fixed.tryAsking.length >= 3 && fixed.tryAsking.every((t) => typeof t === 'string' && t.length < 120));
  assert.ok(fixed.notices.every((n) => n.id && n.text));
});

test('the feed is the fixed file plus what the database says is withdrawn, with the reason', async () => {
  const { db, sqlite } = freshDb({ seed: true });
  const a = await feed(db, fixed);
  assert.deepEqual(a.withdrawn, []);
  assert.equal(a.headsUp.length, fixed.headsUp.length);
  sqlite.exec("UPDATE versions SET yanked = 1, yank_note = 'It could read files outside its folders.' WHERE item_id = 'file-tools'");
  const b = await feed(db, fixed);
  assert.deepEqual(b.withdrawn, [{ kind: 'app', id: 'file-tools', version: '0.1.0', note: 'It could read files outside its folders.' }]);
  assert.deepEqual(await feed(db, null), { version: 1, notices: [], headsUp: [], tryAsking: [], withdrawn: b.withdrawn });
});
