// Makers' accounts: GitHub sign-in, sessions, and registering repos, against a real SQLite database and a fake GitHub.
import test from 'node:test';
import assert from 'node:assert/strict';
import { freshDb } from './lib/db.mjs';
import { HttpError } from '../src/lib/registry/errors.js';
import { signInUrl, completeSignIn, userFor, signOut, account, addRepo, removeRepo, sameSite, cookie, setCookie, sha256 } from '../src/lib/registry/accounts.js';

const rejects = (p, status, re) => assert.rejects(p, (e) => e instanceof HttpError && e.status === status && (!re || re.test(e.message)));
const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });

/** A fake GitHub: one OAuth code, one account, and repos with the signed-in user's permissions. */
function github({ user = { id: 501, login: 'Maker', name: 'A Maker', avatar_url: 'https://avatars.githubusercontent.com/u/501' }, repos = {} } = {}) {
  const calls = [];
  const fetcher = async (url, init = {}) => {
    calls.push(url);
    if (url === 'https://github.com/login/oauth/access_token') {
      const b = JSON.parse(init.body);
      return b.code === 'good-code' && b.client_secret === 'secret' ? json({ access_token: 'gh-token' }) : json({ error: 'bad_verification_code' });
    }
    if (init.headers?.authorization !== 'Bearer gh-token') return json({ message: 'Bad credentials' }, 401);
    if (url === 'https://api.github.com/user') return json(user);
    const m = /^https:\/\/api\.github\.com\/repos\/(.+)$/.exec(url);
    if (m && repos[m[1].toLowerCase()]) return json(repos[m[1].toLowerCase()]);
    return json({ message: 'Not Found' }, 404);
  };
  return { fetcher, calls };
}
const opts = { clientId: 'id', clientSecret: 'secret', redirectUri: 'https://site.example/auth/callback' };
async function signedIn(db, gh) {
  const token = await completeSignIn(db, { ...opts, code: 'good-code', state: 's', expectedState: 's', fetcher: gh.fetcher });
  return { token, user: await userFor(db, token) };
}

test('sign-in starts at GitHub with a fresh state and no scopes', () => {
  const a = signInUrl({ clientId: 'id', redirectUri: opts.redirectUri }), b = signInUrl({ clientId: 'id', redirectUri: opts.redirectUri });
  const u = new URL(a.url);
  assert.equal(u.origin + u.pathname, 'https://github.com/login/oauth/authorize');
  assert.equal(u.searchParams.get('state'), a.state);
  assert.equal(u.searchParams.get('scope'), null, 'asks for no permissions');
  assert.notEqual(a.state, b.state);
  assert.throws(() => signInUrl({ clientId: '', redirectUri: 'x' }), (e) => e.status === 503);
});

test('signing in saves the maker and a session; only its hash is stored', async () => {
  const { db, sqlite } = freshDb();
  const { token, user } = await signedIn(db, github());
  assert.deepEqual({ id: user.id, login: user.login, name: user.name, role: user.role }, { id: 501, login: 'maker', name: 'A Maker', role: 'maker' });
  const row = sqlite.prepare('SELECT * FROM sessions').get();
  assert.equal(row.id, await sha256(token));
  assert.notEqual(row.id, token);
  assert.equal(await userFor(db, 'not-a-session'), null);
  assert.equal(await userFor(db, token, { now: Date.now() + 31 * 86400e3 }), null, 'a session expires after 30 days');
  await signOut(db, token);
  assert.equal(await userFor(db, token), null);
});

test('sign-in is refused with a wrong state or code, or before it is set up', async () => {
  const { db } = freshDb();
  const gh = github();
  await rejects(completeSignIn(db, { ...opts, code: 'good-code', state: 'a', expectedState: 'b', fetcher: gh.fetcher }), 400, /expired/);
  await rejects(completeSignIn(db, { ...opts, code: 'good-code', state: 'a', expectedState: '', fetcher: gh.fetcher }), 400);
  await rejects(completeSignIn(db, { ...opts, code: 'bad-code', state: 'a', expectedState: 'a', fetcher: gh.fetcher }), 400, /did not accept/);
  await rejects(completeSignIn(db, { ...opts, clientSecret: '', code: 'good-code', state: 'a', expectedState: 'a', fetcher: gh.fetcher }), 503);
  assert.equal(gh.calls.filter((c) => c.includes('access_token')).length, 1, 'GitHub was asked only when the state matched');
});

test('signing in again updates the profile; the seeded maintainer is an admin', async () => {
  const { db } = freshDb();
  await signedIn(db, github());
  const { user } = await signedIn(db, github({ user: { id: 501, login: 'Renamed', name: 'New', avatar_url: 'https://evil.example/x.png' } }));
  assert.equal(user.login, 'renamed');
  assert.equal(user.avatarUrl, '', 'only GitHub avatars are kept');
  const admin = await signedIn(db, github({ user: { id: 36478023, login: 'devaraj764' } }));
  assert.equal(admin.user.role, 'admin');
});

test('a maker registers a public repo they administer, and sees what it published', async () => {
  const { db } = freshDb({ seed: true });
  const gh = github({ repos: {
    'maker/tool': { full_name: 'Maker/Tool', private: false, permissions: { admin: true } },
    'someone/else': { full_name: 'someone/else', private: false, permissions: { admin: false } },
    'maker/secret': { full_name: 'maker/secret', private: true, permissions: { admin: true } },
  } });
  const { user } = await signedIn(db, gh);
  assert.deepEqual(await addRepo(db, user, 'https://github.com/Maker/Tool.git', { fetcher: gh.fetcher }), { repo: 'maker/tool', unchanged: false });
  assert.equal((await addRepo(db, user, 'maker/tool', { fetcher: gh.fetcher })).unchanged, true);
  await rejects(addRepo(db, user, 'someone/else', { fetcher: gh.fetcher }), 403, /admin/);
  await rejects(addRepo(db, user, 'maker/secret', { fetcher: gh.fetcher }), 422, /public/);
  await rejects(addRepo(db, user, 'maker/missing', { fetcher: gh.fetcher }), 404);
  await rejects(addRepo(db, user, 'not a repo', { fetcher: gh.fetcher }), 422);
  await rejects(addRepo(db, user, 'devaraj764/sqiril-file-tools', { fetcher: gh.fetcher }), 409, /Another maker/);
  const me = await account(db, user);
  assert.deepEqual(me.repos.map((r) => r.repo), ['maker/tool']);
  assert.deepEqual(me.items, []);
  const admin = await signedIn(db, github({ user: { id: 36478023, login: 'devaraj764' } }));
  assert.deepEqual((await account(db, admin.user)).items.map((i) => [i.kind, i.id]), [['app', 'docs'], ['app', 'file-tools'], ['app', 'notes'], ['app', 'pdf'], ['app', 'sheets'], ['app', 'slides']]);
});

test('an admin can register a repo they do not administer; only the owner or an admin removes it', async () => {
  const { db } = freshDb();
  const repos = { 'other/repo': { full_name: 'other/repo', private: false, permissions: { admin: false } } };
  const admin = await signedIn(db, github({ user: { id: 36478023, login: 'devaraj764' }, repos }));
  await addRepo(db, admin.user, 'other/repo', { fetcher: github({ repos }).fetcher });
  const maker = await signedIn(db, github());
  await rejects(removeRepo(db, maker.user, 'other/repo'), 404);
  assert.deepEqual(await removeRepo(db, admin.user, 'other/repo'), { repo: 'other/repo', removed: true });
});

test('changes from the browser must come from this site, as JSON', () => {
  const req = (h) => new Request('https://site.example/api/me/repos', { method: 'POST', headers: h });
  assert.doesNotThrow(() => sameSite(req({ origin: 'https://site.example', 'content-type': 'application/json' })));
  assert.throws(() => sameSite(req({ origin: 'https://evil.example', 'content-type': 'application/json' })), (e) => e.status === 403);
  assert.throws(() => sameSite(req({ 'content-type': 'application/json' })), (e) => e.status === 403);
  assert.throws(() => sameSite(req({ origin: 'https://site.example', 'content-type': 'text/plain' })), (e) => e.status === 415);
});

test('session cookies are HttpOnly and SameSite, and Secure on https', () => {
  assert.equal(setCookie('a', 'b c', { maxAge: 60 }), 'a=b%20c; Path=/; HttpOnly; SameSite=Lax; Secure; Max-Age=60');
  assert.equal(setCookie('a', '', { maxAge: 0, secure: false }), 'a=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0');
  assert.equal(cookie(new Request('https://x', { headers: { cookie: 'x=1; sqiril_session=abc%3D; y=2' } }), 'sqiril_session'), 'abc=');
});
