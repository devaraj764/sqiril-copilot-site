import test from 'node:test';
import assert from 'node:assert/strict';
import { strToU8, zipSync } from 'fflate';
import { freshDb } from './lib/db.mjs';
import { copyRelease } from '../scripts/db-local-release.mjs';

const REPO = 'devaraj764/sqiril-sheets', TAG = 'v0.1.0';
async function sha(buf) { return [...new Uint8Array(await crypto.subtle.digest('SHA-256', buf))].map((b) => b.toString(16).padStart(2, '0')).join(''); }
async function fake() {
  const zip = zipSync({ 'app.json': strToU8(JSON.stringify({ id: 'sheets', version: '0.1.0' })), 'server.mjs': strToU8('// app') });
  const entry = { id: 'sheets', name: 'Sheets', version: '0.1.0', description: 'Sheets', author: 'Sqiril', license: 'MIT', homepage: `https://github.com/${REPO}`, minSqirilVersion: '0.1.0-beta.4', url: `https://github.com/${REPO}/releases/download/${TAG}/sheets-0.1.0.zip`, sha256: await sha(zip), size: zip.length };
  const fetcher = async (u) => u.endsWith('/index-entry.json') ? Response.json(entry) : u === entry.url ? new Response(zip) : new Response('missing', { status: 404 });
  return { fetcher };
}

test('copying a release into the local database turns the Coming soon app into a released one, and copying again changes nothing', async () => {
  const { db } = freshDb({ seed: true }), { fetcher } = await fake();
  assert.equal((await db.prepare("SELECT status FROM items WHERE id = 'sheets'").first()).status, 'soon');
  assert.deepEqual(await copyRelease({ db, repo: REPO, tag: TAG, fetcher }), { kind: 'app', id: 'sheets', version: '0.1.0', latest: '0.1.0', unchanged: false });
  assert.equal((await db.prepare("SELECT status FROM items WHERE id = 'sheets'").first()).status, 'released');
  assert.equal((await copyRelease({ db, repo: REPO, tag: TAG, fetcher })).unchanged, true);
});

test('a repo that is not a publisher, a bad repo or tag, and a missing release are refused with a sentence', async () => {
  const { db } = freshDb({ seed: true }), { fetcher } = await fake();
  await assert.rejects(copyRelease({ db, repo: 'someone/else', tag: TAG, fetcher: async () => Response.json({}) }), /not registered to publish|Could not read|zip must/i);
  await assert.rejects(copyRelease({ db, repo: 'nope', tag: TAG, fetcher }), /owner\/name/);
  await assert.rejects(copyRelease({ db, repo: REPO, tag: 'main', fetcher }), /release tag/);
  await assert.rejects(copyRelease({ db, repo: REPO, tag: 'v9.9.9', fetcher: async () => new Response('', { status: 404 }) }), /Could not read index-entry\.json/);
});
