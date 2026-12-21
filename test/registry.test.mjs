// The catalog API: run against a real SQLite database with the D1 tables (migrations/), a signing key made here in place of GitHub's,
// and a fake GitHub release to download from.
import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import { zipSync, strToU8 } from 'fflate';
import { verifyGithubToken, ISSUER, AUDIENCE } from '../src/lib/registry/github-oidc.js';
import { list, item, index, download, publish, compareVersions, kindOf } from '../src/lib/registry/registry.js';
import { freshDb } from './lib/db.mjs';
import { HttpError } from '../src/lib/registry/errors.js';

// A signing key in place of GitHub's, and tokens signed with it.
const { privateKey, publicKey } = crypto.generateKeyPairSync('rsa', { modulusLength: 2048 });
const keys = [{ ...publicKey.export({ format: 'jwk' }), kid: 'test-key', use: 'sig', alg: 'RS256' }];
const b64 = (o) => Buffer.from(JSON.stringify(o)).toString('base64url');
function token(claims = {}, { key = privateKey, kid = 'test-key', alg = 'RS256' } = {}) {
  const now = Math.floor(Date.now() / 1000);
  const body = `${b64({ alg, kid, typ: 'JWT' })}.${b64({ iss: ISSUER, aud: AUDIENCE, exp: now + 300, nbf: now - 5, repository: 'devaraj764/sqiril-file-tools', ref: 'refs/tags/v0.2.0', run_id: '42', ...claims })}`;
  return `${body}.${crypto.sign('sha256', Buffer.from(body), key).toString('base64url')}`;
}

// An app release: a zip with app.json, its entry, and a fetcher that serves it at the release address.
function release({ id = 'file-tools', version = '0.2.0', repo = 'devaraj764/sqiril-file-tools', tag = `v${version}`, manifest } = {}) {
  const zip = zipSync({ 'app.json': strToU8(JSON.stringify(manifest ?? { id, version })), 'server.mjs': strToU8('// app') });
  const url = `https://github.com/${repo}/releases/download/${tag}/${id}-${version}.zip`;
  const entry = { id, name: 'File tools', version, description: 'Files', author: 'Sqiril', license: 'MIT', homepage: `https://github.com/${repo}`, minSqirilVersion: '0.1.0', icon: 'data:image/svg+xml;base64,PHN2Zy8+', url, sha256: crypto.createHash('sha256').update(zip).digest('hex'), size: zip.length };
  const fetcher = async (u) => (u === url ? new Response(zip, { headers: { 'content-length': String(zip.length) } }) : new Response('missing', { status: 404 }));
  return { zip, entry, fetcher };
}
const rejects = (p, status, re) => assert.rejects(p, (e) => e instanceof HttpError && e.status === status && (!re || re.test(e.message)));

test('versions sort as numbers, a pre-release before its release', () => {
  assert.equal(compareVersions('0.10.0', '0.9.9'), 1);
  assert.equal(compareVersions('1.0.0-beta.1', '1.0.0'), -1);
  assert.equal(compareVersions('1.0.0', '1.0.0'), 0);
});

test('a GitHub token is accepted only when signed, from GitHub, for this list and current', async () => {
  const claims = await verifyGithubToken(token(), { keys });
  assert.equal(claims.repository, 'devaraj764/sqiril-file-tools');
  const other = crypto.generateKeyPairSync('rsa', { modulusLength: 2048 }).privateKey;
  await rejects(verifyGithubToken(token({}, { key: other }), { keys }), 401, /signature/);
  await rejects(verifyGithubToken(token({}, { kid: 'nope' }), { keys }), 401, /not signed by GitHub/);
  await rejects(verifyGithubToken(token({ iss: 'https://evil.example' }), { keys }), 401, /issued/);
  await rejects(verifyGithubToken(token({ aud: 'something-else' }), { keys }), 401, /audience/);
  await rejects(verifyGithubToken(token({ exp: Math.floor(Date.now() / 1000) - 600 }), { keys }), 401, /expired/);
  await rejects(verifyGithubToken('not.a.token', { keys }), 401);
  await rejects(verifyGithubToken('', { keys }), 401);
  const [h, , s] = token().split('.');
  await rejects(verifyGithubToken(`${h}.${b64({ iss: ISSUER, aud: AUDIENCE, exp: 9e9, repository: 'someone/else' })}.${s}`, { keys }), 401, /signature/, 'changed claims break the signature');
});

test('the seeded list serves File tools 0.1.0, with the download on this site', async () => {
  const { db } = freshDb({ seed: true });
  const idx = await index(db, 'app', 'https://apps.example');
  assert.equal(idx.apps.length, 1);
  const [a] = idx.apps;
  assert.equal(a.id, 'file-tools');
  assert.equal(a.version, '0.1.0');
  assert.equal(a.url, 'https://apps.example/download/apps/file-tools-0.1.0.zip');
  assert.equal(a.sha256, 'bd1810cc9d4f71c0fb0da829b8ab00e3211f5a70152f8ff9014752f220a8afda');
  assert.equal(a.size, 783871);
  assert.match(a.icon, /^data:image\/svg\+xml;base64,/);
  assert.equal(await download(db, 'app', 'file-tools-0.1.0.zip'), 'https://github.com/devaraj764/sqiril-file-tools/releases/download/v0.1.0/file-tools-0.1.0.zip');
  assert.equal((await list(db, 'app')).find((a) => a.id === 'file-tools').downloads, 1, 'the download was counted');
  await rejects(download(db, 'app', 'file-tools-9.9.9.zip'), 404);
  await rejects(download(db, 'app', '../etc/passwd'), 404);
});

test('a release workflow publishes a new version, and it becomes the latest', async () => {
  const { db } = freshDb({ seed: true });
  const r = release();
  const claims = await verifyGithubToken(token(), { keys });
  assert.deepEqual(await publish(db, claims, r.entry, { fetcher: r.fetcher }), { kind: 'app', id: 'file-tools', version: '0.2.0', latest: '0.2.0', unchanged: false });
  const [a] = (await index(db, 'app', 'https://apps.example')).apps;
  assert.equal(a.version, '0.2.0');
  assert.equal(a.sha256, r.entry.sha256);
  const detail = await item(db, 'app', 'file-tools');
  assert.deepEqual(detail.versions.map((v) => v.version), ['0.2.0', '0.1.0']);
  assert.equal(detail.versions[0].tag, 'v0.2.0');
  assert.equal((await publish(db, claims, r.entry, { fetcher: r.fetcher })).unchanged, true, 'publishing the same zip again changes nothing');
  const other = release({ manifest: { id: 'file-tools', version: '0.2.0', extra: 1 } });
  await rejects(publish(db, claims, other.entry, { fetcher: other.fetcher }), 409, /already published/);
});

test('an older version can be added without replacing the latest', async () => {
  const { db } = freshDb({ seed: true });
  const r = release({ version: '0.0.9' });
  const done = await publish(db, await verifyGithubToken(token({ ref: 'refs/tags/v0.0.9' }), { keys }), r.entry, { fetcher: r.fetcher });
  assert.equal(done.latest, '0.1.0');
  assert.equal((await index(db, 'app', 'https://x')).apps[0].version, '0.1.0');
});

test('a first publish adds a new app owned by its repo', async () => {
  const { db, sqlite } = freshDb();
  sqlite.exec("INSERT INTO publishers (repo) VALUES ('devaraj764/sqiril-mail')");
  const r = release({ id: 'mail', version: '0.1.0', repo: 'devaraj764/sqiril-mail' });
  const claims = await verifyGithubToken(token({ repository: 'devaraj764/sqiril-mail', ref: 'refs/tags/v0.1.0' }), { keys });
  await publish(db, claims, r.entry, { fetcher: r.fetcher });
  assert.deepEqual((await list(db, 'app')).map((a) => [a.id, a.repo]), [['mail', 'devaraj764/sqiril-mail']]);
});

test('publishing is refused for the wrong repo, tag, address, zip or entry', async () => {
  const { db, sqlite } = freshDb({ seed: true });
  const claims = await verifyGithubToken(token(), { keys });
  const r = release();
  const pub = (c, e, f = r.fetcher) => publish(db, c, e, { fetcher: f });

  await rejects(pub({ ...claims, repository: 'stranger/repo' }, r.entry), 403, /not registered/);
  sqlite.exec("INSERT INTO publishers (repo) VALUES ('devaraj764/sqiril-mail')");
  const theirs = release({ repo: 'devaraj764/sqiril-mail' });
  await rejects(pub({ ...claims, repository: 'devaraj764/sqiril-mail' }, theirs.entry, theirs.fetcher), 403, /belongs to another repo/);
  await rejects(pub({ ...claims, ref: 'refs/heads/main' }, r.entry), 403, /tag/);
  await rejects(pub({ ...claims, ref: 'refs/tags/v9.9.9' }, r.entry), 422, /release for v9\.9\.9/, 'the zip must be on the tag the token was made for');
  await rejects(pub(claims, { ...r.entry, url: 'https://evil.example/file-tools-0.2.0.zip' }), 422, /release/);
  await rejects(pub(claims, { ...r.entry, url: `https://github.com/devaraj764/other/releases/download/v0.2.0/x.zip` }), 422, /release/);
  await rejects(pub(claims, { ...r.entry, sha256: 'a'.repeat(64) }), 422, /SHA-256/);
  await rejects(pub(claims, { ...r.entry, size: r.entry.size + 1 }), 422, /bytes/);
  await rejects(pub(claims, { ...r.entry, id: 'Bad Id' }), 422, /id/);
  await rejects(pub(claims, { ...r.entry, version: 'latest' }), 422, /version/);
  await rejects(pub(claims, { ...r.entry, icon: 'data:text/html;base64,PGgxPg==' }), 422, /icon/);
  await rejects(pub(claims, { ...r.entry, size: 6 * 1024 * 1024 }), 422, /size/);
  await rejects(pub(claims, r.entry, async () => new Response('gone', { status: 404 })), 422, /could not be downloaded/);
  const lying = release({ manifest: { id: 'file-tools', version: '0.1.5' } });
  await rejects(pub(claims, lying.entry, lying.fetcher), 422, /app\.json says/);
  const noManifest = { ...r };
  const bare = zipSync({ 'server.mjs': strToU8('x') });
  noManifest.entry = { ...r.entry, sha256: crypto.createHash('sha256').update(bare).digest('hex'), size: bare.length };
  await rejects(pub(claims, noManifest.entry, async () => new Response(bare)), 422, /app\.json/);
  assert.equal((await index(db, 'app', 'https://x')).apps[0].version, '0.1.0', 'nothing was published');
});

test('a hidden app or a withdrawn version is not served', async () => {
  const { db, sqlite } = freshDb({ seed: true });
  sqlite.exec("UPDATE versions SET yanked = 1 WHERE item_id = 'file-tools'");
  assert.equal((await index(db, 'app', 'https://x')).apps.length, 0);
  await rejects(download(db, 'app', 'file-tools-0.1.0.zip'), 404);
  sqlite.exec("UPDATE versions SET yanked = 0; UPDATE items SET listed = 0");
  assert.equal((await list(db, 'app')).length, 0);
  await rejects(item(db, 'app', 'file-tools'), 404);
  await rejects(download(db, 'app', 'file-tools-0.1.0.zip'), 404);
});

// A guide or a plugin release: a zip with the files its kind needs.
function kindRelease(kind, files, { id, version = '1.0.0', repo = 'devaraj764/sqiril-file-tools' } = {}) {
  const zip = zipSync(Object.fromEntries(Object.entries(files).map(([n, v]) => [n, strToU8(typeof v === 'string' ? v : JSON.stringify(v))])));
  const url = `https://github.com/${repo}/releases/download/v${version}/${id}-${version}.zip`;
  const entry = { kind, id, name: id, version, url, sha256: crypto.createHash('sha256').update(zip).digest('hex'), size: zip.length };
  return { entry, fetcher: async (u) => (u === url ? new Response(zip) : new Response('missing', { status: 404 })) };
}

test('kinds are named in paths by their plural', () => {
  assert.equal(kindOf('apps'), 'app');
  assert.equal(kindOf('guides'), 'guide');
  assert.equal(kindOf('plugin'), 'plugin');
  // the public names, and the older one that Sqiril builds before the rename still ask for
  assert.equal(kindOf('mcp-servers'), 'plugin'); assert.equal(kindOf('mcp-server'), 'plugin'); assert.equal(kindOf('plugins'), 'plugin');
  assert.throws(() => kindOf('themes'), (e) => e.status === 404);
});

test('a site guide is published, listed and downloaded on its own list', async () => {
  const { db } = freshDb({ seed: true });
  const claims = await verifyGithubToken(token({ ref: 'refs/tags/v1.0.0' }), { keys });
  const g = kindRelease('guide', { 'site.json': { id: 'example.com', name: 'Example', matches: ['https://*.example.com/*'] }, 'GUIDE.md': '# Example\nHow it works.' }, { id: 'example.com' });
  assert.equal((await publish(db, claims, g.entry, { fetcher: g.fetcher })).kind, 'guide');
  const idx = await index(db, 'guide', 'https://s.example');
  assert.deepEqual(idx.guides.map((x) => [x.id, x.url]), [['example.com', 'https://s.example/download/guides/example.com-1.0.0.zip']]);
  assert.equal((await index(db, 'app', 'https://s.example')).apps.length, 1, 'apps are a separate list');
  assert.match(await download(db, 'guide', 'example.com-1.0.0.zip'), /example\.com-1\.0\.0\.zip$/);
  await rejects(download(db, 'app', 'example.com-1.0.0.zip'), 404, undefined, 'a guide is not an app');

  const noGuide = kindRelease('guide', { 'site.json': { id: 'other.com' } }, { id: 'other.com' });
  await rejects(publish(db, claims, noGuide.entry, { fetcher: noGuide.fetcher }), 422, /GUIDE\.md/);
  const wrongSite = kindRelease('guide', { 'site.json': { id: 'evil.com' }, 'GUIDE.md': 'x' }, { id: 'other.com' });
  await rejects(publish(db, claims, wrongSite.entry, { fetcher: wrongSite.fetcher }), 422, /evil\.com/);
});

test('a plugin needs a mcp-server.json naming one MCP server', async () => {
  const { db } = freshDb({ seed: true });
  const claims = await verifyGithubToken(token({ ref: 'refs/tags/v1.0.0' }), { keys });
  const ok = kindRelease('plugin', { 'mcp-server.json': { id: 'linear', version: '1.0.0', name: 'Linear', server: { url: 'https://mcp.linear.app/sse' } } }, { id: 'linear' });
  await publish(db, claims, ok.entry, { fetcher: ok.fetcher });
  assert.ok((await list(db, 'plugin')).some((x) => x.id === 'linear'), 'the published plugin is listed, beside the seeded pointers');
  const both = kindRelease('plugin', { 'mcp-server.json': { id: 'two', version: '1.0.0', server: { url: 'https://x.example', command: 'node' } } }, { id: 'two' });
  await rejects(publish(db, claims, both.entry, { fetcher: both.fetcher }), 422, /either/);
  const plain = kindRelease('plugin', { 'mcp-server.json': { id: 'http', version: '1.0.0', server: { url: 'http://x.example' } } }, { id: 'http' });
  await rejects(publish(db, claims, plain.entry, { fetcher: plain.fetcher }), 422, /https/);
  await rejects(publish(db, claims, { ...ok.entry, kind: 'theme' }, { fetcher: ok.fetcher }), 422, /kind/);
});

test('the list says which apps are tool packs and which are Coming soon, and a first release turns a soon item into an app', async () => {
  const { db, sqlite } = freshDb({ seed: true });
  const i = await index(db, 'app', 'https://apps.example');
  assert.deepEqual(i.apps.map((a) => a.id), ['file-tools'], 'only released apps have a download');
  assert.equal(i.apps[0].toolsOnly, true, 'File tools is a tool pack: no screen');
  assert.deepEqual(i.soon.map((a) => a.id), ['docs', 'notes', 'pdf', 'sheets', 'slides']);
  assert.equal(i.soon.find((a) => a.id === 'sheets').homepage, 'https://github.com/devaraj764/sqiril-sheets');
  assert.ok(!('url' in i.soon[0]) && !('sha256' in i.soon[0]), 'a soon item offers nothing to download');
  const all = await list(db, 'app');
  assert.equal(all.find((a) => a.id === 'sheets').status, 'soon');
  assert.equal(all.find((a) => a.id === 'sheets').version, '', 'no version yet');
  assert.equal(all.find((a) => a.id === 'file-tools').status, 'released');

  // The Sheets repo publishes its first version: it is an app now, and leaves the Coming soon list. Its flag stays 0 (an app with a screen).
  const r = release({ id: 'sheets', version: '0.1.0', repo: 'devaraj764/sqiril-sheets' });
  const claims = await verifyGithubToken(token({ repository: 'devaraj764/sqiril-sheets', ref: 'refs/tags/v0.1.0' }), { keys });
  await publish(db, claims, r.entry, { fetcher: r.fetcher });
  const j = await index(db, 'app', 'https://apps.example');
  assert.deepEqual(j.apps.map((a) => a.id), ['file-tools', 'sheets']);
  assert.equal(j.apps.find((a) => a.id === 'sheets').toolsOnly, undefined);
  assert.deepEqual(j.soon.map((a) => a.id), ['docs', 'notes', 'pdf', 'slides']);

  // A new File tools release that does not mention the flag leaves it as it was; one that says false clears it.
  const f = release({ id: 'file-tools', version: '0.2.0' });
  const fc = await verifyGithubToken(token(), { keys });
  await publish(db, fc, f.entry, { fetcher: f.fetcher });
  assert.equal((await index(db, 'app', 'https://apps.example')).apps.find((a) => a.id === 'file-tools').toolsOnly, true);
  const g = release({ id: 'file-tools', version: '0.3.0' }); g.entry.toolsOnly = false;
  await publish(db, await verifyGithubToken(token({ ref: 'refs/tags/v0.3.0' }), { keys }), g.entry, { fetcher: g.fetcher });
  assert.equal((await index(db, 'app', 'https://apps.example')).apps.find((a) => a.id === 'file-tools').toolsOnly, undefined);
  void sqlite;
});

test('the editors listed as Coming soon come with an icon, and the list serves it', async () => {
  const { db } = freshDb({ seed: true });
  const soon = (await index(db, 'app', 'https://apps.example')).soon;   // the list the apps API serves
  assert.deepEqual(soon.map((s) => s.id), ['docs', 'notes', 'pdf', 'sheets', 'slides']);
  for (const s of soon) assert.match(s.icon, /^data:image\/svg\+xml;base64,[A-Za-z0-9+/=]+$/, `${s.id} has an icon`);
});

test('the list says which kinds of file an app opens: from the editors listed before, and from a release that says it', async () => {
  const { db } = freshDb({ seed: true });
  const soon = (await index(db, 'app', 'https://apps.example')).soon;
  assert.deepEqual(Object.fromEntries(soon.map((s) => [s.id, s.opens])), { docs: ['.docx'], notes: ['.md', '.markdown', '.txt'], pdf: ['.pdf'], sheets: ['.xlsx', '.xlsm'], slides: ['.pptx'] });
  const [ft] = (await index(db, 'app', 'https://apps.example')).apps;
  assert.equal(ft.opens, undefined, 'an app that opens nothing does not say so');
  // a release of Sheets says what it opens: written down, cleaned (lower case, only real extensions, no repeats)
  const r = release({ id: 'sheets', repo: 'devaraj764/sqiril-sheets', version: '0.1.0' });
  r.entry.opens = ['.XLSX', '.xlsm', 'xlsx', '.bad name', '.csv', '.xlsx'];
  const sheetsClaims = await verifyGithubToken(token({ repository: 'devaraj764/sqiril-sheets', ref: 'refs/tags/v0.1.0' }), { keys });
  await publish(db, sheetsClaims, r.entry, { fetcher: r.fetcher });
  const sheets = (await index(db, 'app', 'https://apps.example')).apps.find((a) => a.id === 'sheets');
  assert.deepEqual(sheets.opens, ['.xlsx', '.xlsm', '.csv']);
  // a later release that does not say keeps what the item had
  const r2 = release({ id: 'sheets', repo: 'devaraj764/sqiril-sheets', version: '0.1.1' });
  await publish(db, await verifyGithubToken(token({ repository: 'devaraj764/sqiril-sheets', ref: 'refs/tags/v0.1.1' }), { keys }), r2.entry, { fetcher: r2.fetcher });
  assert.deepEqual((await index(db, 'app', 'https://apps.example')).apps.find((a) => a.id === 'sheets').opens, ['.xlsx', '.xlsm', '.csv']);
});

test('a plugin that is only a pointer is listed with its server inline and no zip; a zip plugin keeps its download', async () => {
  const { db } = freshDb();
  const idx = await index(db, 'plugin', 'https://x');
  const ids = idx['mcp-servers'].map((p) => p.id);
  for (const id of ['fetch', 'time', 'duckduckgo', 'wikipedia', 'context7', 'deepwiki', 'mslearn', 'cfdocs']) assert.ok(ids.includes(id), id);
  const fetchP = idx['mcp-servers'].find((p) => p.id === 'fetch'), web = idx['mcp-servers'].find((p) => p.id === 'context7');
  assert.deepEqual(fetchP.server, { command: 'uvx', args: ['mcp-server-fetch'] });
  assert.deepEqual(web.server, { url: 'https://mcp.context7.com/mcp' });
  for (const p of idx['mcp-servers']) { assert.equal(p.url, undefined, `${p.id} has no zip`); assert.equal(p.sha256, undefined); assert.match(p.version, /^\d+\.\d+\.\d+$/); assert.match(p.homepage, /^https:\/\//); assert.ok(p.description.length > 20); }
  assert.equal(JSON.stringify(idx).includes('"env"'), false, 'no environment values are listed');
  // the same list for apps is untouched by plugins
  assert.ok((await index(db, 'app', 'https://x')).apps.every((a) => a.server === undefined && a.url));
  // a hidden plugin is not listed
  await db.prepare("UPDATE items SET listed = 0 WHERE kind = 'plugin' AND id = 'time'").run();
  assert.ok(!(await index(db, 'plugin', 'https://x'))['mcp-servers'].some((p) => p.id === 'time'));
});

test('the MCP servers list answers under the key of the address it was asked at, so older Sqiril builds keep working', async () => {
  const { db } = freshDb({ seed: true });
  const now = await index(db, 'plugin', 'https://x'), old = await index(db, 'plugin', 'https://x', 'plugins');
  assert.ok(now['mcp-servers'].length >= 8 && now.plugins === undefined);
  assert.deepEqual(old.plugins.map((p) => p.id), now['mcp-servers'].map((p) => p.id));
  assert.equal(old['mcp-servers'], undefined);
});

test('a plugin published as a zip is listed with its download, beside the pointer plugins', async () => {
  const { db } = freshDb();
  await db.prepare("INSERT INTO publishers (repo, user_id) VALUES ('someone/their-plugin', 36478023)").run();
  const zip = zipSync({ 'mcp-server.json': strToU8(JSON.stringify({ id: 'theirs', version: '1.0.0', server: { url: 'https://theirs.example.com/mcp' } })) });
  const sha = crypto.createHash('sha256').update(zip).digest('hex');
  const url = 'https://github.com/someone/their-plugin/releases/download/v1.0.0/theirs-1.0.0.zip';
  const fetcher = async (u) => (u === url ? new Response(zip, { headers: { 'content-length': String(zip.length) } }) : new Response('missing', { status: 404 }));
  const claims = { repository: 'someone/their-plugin', ref: 'refs/tags/v1.0.0', run_id: '7' };
  await publish(db, claims, { kind: 'mcp-server', id: 'theirs', name: 'Theirs', version: '1.0.0', description: 'x', author: 'y', license: 'MIT', homepage: 'https://example.com', url, sha256: sha, size: zip.length }, { fetcher });
  const idx = await index(db, 'plugin', 'https://x'), theirs = idx['mcp-servers'].find((p) => p.id === 'theirs');
  assert.equal(theirs.url, 'https://x/download/mcp-servers/theirs-1.0.0.zip'); assert.equal(theirs.sha256, sha); assert.equal(theirs.server, undefined);
  assert.ok(idx['mcp-servers'].find((p) => p.id === 'fetch').server);
});
