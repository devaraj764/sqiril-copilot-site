// GET /auth/github: "Sign in with GitHub". Sends the browser to GitHub with a one-time state kept in a cookie for /auth/callback.
import { env } from 'cloudflare:workers';
import { handle } from '../../lib/registry/errors.js';
import { STATE_COOKIE, isSecure, setCookie, signInUrl } from '../../lib/registry/accounts.js';

export const prerender = false;
export const GET = ({ url }) => handle(async () => {
  const { url: to, state } = signInUrl({ clientId: env.GITHUB_CLIENT_ID, redirectUri: `${url.origin}/auth/callback` });
  return new Response(null, { status: 302, headers: { location: to, 'set-cookie': setCookie(STATE_COOKIE, state, { maxAge: 600, secure: isSecure(url) }) } });
});
