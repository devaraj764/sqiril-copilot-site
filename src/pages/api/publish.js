// POST /api/publish: an item's release workflow adds its new version. Authorization: Bearer <GitHub Actions OIDC token, audience "sqiril-apps">;
// body: the release's index-entry.json, with "kind" (app, guide or mcp-server; app when left out). See registry.js publish() for every check.
import { env } from 'cloudflare:workers';
import { HttpError, handle, reply } from '../../lib/registry/errors.js';
import { githubKeys, verifyGithubToken } from '../../lib/registry/github-oidc.js';
import { publish } from '../../lib/registry/registry.js';

export const prerender = false;
export const POST = ({ request }) => handle(async () => {
  const token = (request.headers.get('authorization') || '').replace(/^Bearer\s+/i, '');
  const claims = await verifyGithubToken(token, { keys: await githubKeys() });
  if (Number(request.headers.get('content-length') || 0) > 256 * 1024) throw new HttpError(413, 'The entry is too large.');
  let entry; try { entry = await request.json(); } catch { throw new HttpError(400, 'The body must be the release\'s index-entry.json.'); }
  const done = await publish(env.DB, claims, entry);
  return reply(done, done.unchanged ? 200 : 201);
});
