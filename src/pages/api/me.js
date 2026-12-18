// GET /api/me: the signed-in maker, their repos and what those repos published.
import { env } from 'cloudflare:workers';
import { HttpError, handle, reply } from '../../lib/registry/errors.js';
import { COOKIE, account, cookie, userFor } from '../../lib/registry/accounts.js';

export const prerender = false;
export const GET = ({ request }) => handle(async () => {
  const user = await userFor(env.DB, cookie(request, COOKIE));
  if (!user) throw new HttpError(401, 'Sign in first.');
  return reply(await account(env.DB, user), 200, { 'cache-control': 'private, no-store' });
});
