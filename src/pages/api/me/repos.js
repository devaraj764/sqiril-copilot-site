// POST /api/me/repos {"repo": "owner/name"}: register a repo to publish from (you must administer it on GitHub).
// DELETE /api/me/repos {"repo": "owner/name"}: stop it publishing; what it published stays.
import { env } from 'cloudflare:workers';
import { HttpError, handle, reply } from '../../../lib/registry/errors.js';
import { COOKIE, addRepo, cookie, removeRepo, sameSite, userFor } from '../../../lib/registry/accounts.js';

export const prerender = false;
const signedIn = async (request) => {
  sameSite(request);
  const user = await userFor(env.DB, cookie(request, COOKIE));
  if (!user) throw new HttpError(401, 'Sign in first.');
  let body; try { body = await request.json(); } catch { throw new HttpError(400, 'Send {"repo": "owner/name"}.'); }
  return { user, repo: body?.repo };
};
export const POST = ({ request }) => handle(async () => {
  const { user, repo } = await signedIn(request);
  const done = await addRepo(env.DB, user, repo);
  return reply(done, done.unchanged ? 200 : 201);
});
export const DELETE = ({ request }) => handle(async () => {
  const { user, repo } = await signedIn(request);
  return reply(await removeRepo(env.DB, user, repo));
});
