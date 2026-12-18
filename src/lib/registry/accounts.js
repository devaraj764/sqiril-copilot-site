// Makers' accounts: sign in with GitHub, a session cookie, and the repos a maker registers to publish from.
//
// Sign-in uses a GitHub OAuth app (GITHUB_CLIENT_ID and the secret GITHUB_CLIENT_SECRET) and asks for no scopes, so the token GitHub gives
// can only read public data. It is kept with the session, on the server, to check that the user administers a repo they register.
// The browser gets a random session token in an HttpOnly cookie; the database keeps only its SHA-256.
import { HttpError } from './errors.js';

export const COOKIE = 'sqiril_session';
export const STATE_COOKIE = 'sqiril_oauth_state';
export const SESSION_DAYS = 30;
const GITHUB = 'https://github.com', API = 'https://api.github.com';
const REPO_RE = /^[\w.-]{1,100}\/[\w.-]{1,100}$/;

const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
export const sha256 = async (s) => hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)));
export const randomToken = () => btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(32)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');

/** A cookie's value from a request, or ''. */
export function cookie(request, name) {
  for (const part of (request.headers.get('cookie') || '').split(';')) {
    const i = part.indexOf('=');
    if (i > 0 && part.slice(0, i).trim() === name) return decodeURIComponent(part.slice(i + 1).trim());
  }
  return '';
}
/** A Set-Cookie header: HttpOnly, SameSite=Lax, and Secure except on http://localhost. */
export function setCookie(name, value, { maxAge, secure = true, path = '/' } = {}) {
  return [`${name}=${encodeURIComponent(value)}`, `Path=${path}`, 'HttpOnly', 'SameSite=Lax', secure && 'Secure', maxAge !== undefined && `Max-Age=${maxAge}`].filter(Boolean).join('; ');
}
export const isSecure = (url) => new URL(url).protocol === 'https:';

/** A browser request that changes something must come from this site (the cookie alone is not proof), with a JSON body. */
export function sameSite(request) {
  const origin = request.headers.get('origin');
  if (!origin || origin !== new URL(request.url).origin) throw new HttpError(403, 'That request did not come from this site.');
  if (!/^application\/json\b/.test(request.headers.get('content-type') || '')) throw new HttpError(415, 'Send JSON.');
}

/** Where "Sign in with GitHub" sends the browser, and the state to keep in a cookie for the callback. */
export function signInUrl({ clientId, redirectUri }) {
  if (!clientId) throw new HttpError(503, 'Sign-in is not set up on this site yet.');
  const state = randomToken();
  const u = new URL(`${GITHUB}/login/oauth/authorize`);
  u.search = new URLSearchParams({ client_id: clientId, redirect_uri: redirectUri, state, allow_signup: 'true' }).toString();
  return { url: u.toString(), state };
}

const gh = (fetcher, token, path) => fetcher(`${API}${path}`, { headers: { authorization: `Bearer ${token}`, accept: 'application/vnd.github+json', 'user-agent': 'sqiril-catalog' } });

/**
 * Finishes sign-in: checks the state, swaps the code for a token, reads the GitHub account, saves the user and starts a session.
 * Returns the session token for the cookie.
 */
export async function completeSignIn(db, { code, state, expectedState, clientId, clientSecret, redirectUri, fetcher = fetch, now = Date.now() }) {
  if (!clientId || !clientSecret) throw new HttpError(503, 'Sign-in is not set up on this site yet.');
  if (!code || !state || !expectedState || state !== expectedState) throw new HttpError(400, 'The sign-in link expired or was not started here. Try again.');
  const res = await fetcher(`${GITHUB}/login/oauth/access_token`, {
    method: 'POST', headers: { accept: 'application/json', 'content-type': 'application/json', 'user-agent': 'sqiril-catalog' },
    body: JSON.stringify({ client_id: clientId, client_secret: clientSecret, code, redirect_uri: redirectUri }),
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok || !body.access_token) throw new HttpError(400, 'GitHub did not accept the sign-in. Try again.');
  const me = await gh(fetcher, body.access_token, '/user');
  if (!me.ok) throw new HttpError(502, 'GitHub did not say who you are. Try again.');
  const u = await me.json();
  if (!Number.isInteger(u.id) || typeof u.login !== 'string') throw new HttpError(502, 'GitHub sent an account this site cannot read.');
  const avatar = /^https:\/\/avatars\.githubusercontent\.com\/[^\s"'<>]{1,300}$/.test(u.avatar_url || '') ? u.avatar_url : '';
  const token = randomToken();
  const expires = new Date(now + SESSION_DAYS * 86400e3).toISOString();
  await db.batch([
    db.prepare(`INSERT INTO users (id, login, name, avatar_url) VALUES (?, ?, ?, ?)
      ON CONFLICT (id) DO UPDATE SET login = excluded.login, name = excluded.name, avatar_url = excluded.avatar_url, last_login_at = datetime('now')`)
      .bind(u.id, u.login.toLowerCase(), String(u.name ?? '').slice(0, 100), avatar),
    db.prepare('DELETE FROM sessions WHERE user_id = ? AND expires_at < ?').bind(u.id, new Date(now).toISOString()),
    db.prepare('INSERT INTO sessions (id, user_id, github_token, expires_at) VALUES (?, ?, ?, ?)').bind(await sha256(token), u.id, body.access_token, expires),
  ]);
  return token;
}

/** The signed-in user for a session token ({ id, login, name, avatarUrl, role, githubToken }), or null. */
export async function userFor(db, token, { now = Date.now() } = {}) {
  if (!token) return null;
  const r = await db.prepare(`SELECT u.*, s.github_token FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.id = ? AND s.expires_at > ?`)
    .bind(await sha256(token), new Date(now).toISOString()).first();
  return r ? { id: r.id, login: r.login, name: r.name, avatarUrl: r.avatar_url, role: r.role, githubToken: r.github_token } : null;
}

export async function signOut(db, token) {
  if (token) await db.prepare('DELETE FROM sessions WHERE id = ?').bind(await sha256(token)).run();
}

/** What the Account page shows: the user, their repos, and what those repos published. */
export async function account(db, user) {
  const { results: repos } = await db.prepare('SELECT repo, added_at FROM publishers WHERE user_id = ? ORDER BY repo').bind(user.id).all();
  const { results: items } = await db.prepare(`SELECT i.kind, i.id, i.name, i.latest, i.downloads, i.listed, i.repo FROM items i JOIN publishers p ON p.repo = i.repo
    WHERE p.user_id = ? ORDER BY i.name COLLATE NOCASE`).bind(user.id).all();
  return {
    user: { login: user.login, name: user.name, avatarUrl: user.avatarUrl, role: user.role },
    repos: repos.map((r) => ({ repo: r.repo, addedAt: r.added_at })),
    items: items.map((i) => ({ kind: i.kind, id: i.id, name: i.name, version: i.latest, downloads: i.downloads, listed: !!i.listed, repo: i.repo })),
  };
}

/**
 * Registers a repo to publish from. The repo must exist and be public, and the user must administer it on GitHub (an admin of this site
 * may register any public repo). A repo another maker registered stays theirs.
 */
export async function addRepo(db, user, raw, { fetcher = fetch } = {}) {
  const name = String(raw ?? '').trim().replace(/^https:\/\/github\.com\//i, '').replace(/\.git$/i, '').replace(/\/+$/, '');
  if (!REPO_RE.test(name)) throw new HttpError(422, 'Give the repo as owner/name, for example devaraj764/sqiril-file-tools.');
  const repo = name.toLowerCase();
  const taken = await db.prepare('SELECT user_id FROM publishers WHERE repo = ?').bind(repo).first();
  if (taken) {
    if (taken.user_id === user.id) return { repo, unchanged: true };
    throw new HttpError(409, 'Another maker already registered that repo.');
  }
  const res = await gh(fetcher, user.githubToken, `/repos/${name}`);
  if (res.status === 404) throw new HttpError(404, 'GitHub has no public repo with that name.');
  if (!res.ok) throw new HttpError(502, 'GitHub could not be asked about that repo. Try again.');
  const r = await res.json();
  if (r.private) throw new HttpError(422, 'Only public repos can publish: people need to see the code they install.');
  if (!r.permissions?.admin && user.role !== 'admin') throw new HttpError(403, 'You need to be an admin of that repo on GitHub to register it.');
  await db.prepare('INSERT INTO publishers (repo, user_id) VALUES (?, ?)').bind(String(r.full_name || name).toLowerCase(), user.id).run();
  return { repo: String(r.full_name || name).toLowerCase(), unchanged: false };
}

/** Stops a repo from publishing. What it published stays in the catalog. */
export async function removeRepo(db, user, raw) {
  const repo = String(raw ?? '').trim().toLowerCase();
  const r = await db.prepare('DELETE FROM publishers WHERE repo = ? AND (user_id = ? OR ? = \'admin\')').bind(repo, user.id, user.role).run();
  if (!r.meta?.changes) throw new HttpError(404, 'That repo is not one of yours.');
  return { repo, removed: true };
}
