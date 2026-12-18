// GET /auth/callback: GitHub sends the browser back here after sign-in. Starts a session and goes to the Account page.
import { env } from 'cloudflare:workers';
import { HttpError } from '../../lib/registry/errors.js';
import { COOKIE, SESSION_DAYS, STATE_COOKIE, completeSignIn, cookie, isSecure, setCookie } from '../../lib/registry/accounts.js';

export const prerender = false;
export const GET = async ({ request, url }) => {
  const secure = isSecure(url);
  const headers = new Headers({ location: '/account' });
  headers.append('set-cookie', setCookie(STATE_COOKIE, '', { maxAge: 0, secure }));
  try {
    const token = await completeSignIn(env.DB, {
      code: url.searchParams.get('code'), state: url.searchParams.get('state'), expectedState: cookie(request, STATE_COOKIE),
      clientId: env.GITHUB_CLIENT_ID, clientSecret: env.GITHUB_CLIENT_SECRET, redirectUri: `${url.origin}/auth/callback`,
    });
    headers.append('set-cookie', setCookie(COOKIE, token, { maxAge: SESSION_DAYS * 86400, secure }));
  } catch (e) {
    if (!(e instanceof HttpError)) console.error(e);
    headers.set('location', `/account?error=${encodeURIComponent(e instanceof HttpError ? e.message : 'Sign-in failed. Try again.')}`);
  }
  return new Response(null, { status: 302, headers });
};
