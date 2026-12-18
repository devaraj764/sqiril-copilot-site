// POST /auth/logout: ends the session.
import { env } from 'cloudflare:workers';
import { handle, reply } from '../../lib/registry/errors.js';
import { COOKIE, cookie, isSecure, sameSite, setCookie, signOut } from '../../lib/registry/accounts.js';

export const prerender = false;
export const POST = ({ request, url }) => handle(async () => {
  sameSite(request);
  await signOut(env.DB, cookie(request, COOKIE));
  return reply({ signedOut: true }, 200, { 'set-cookie': setCookie(COOKIE, '', { maxAge: 0, secure: isSecure(url) }) });
});
