// GET /api/releases: the listed releases of Sqiril Copilot, newest first (?limit=n). Public.
// POST /api/releases: the Sqiril Copilot release workflow adds a release. Authorization: Bearer <GitHub Actions OIDC token, audience "sqiril-apps">;
// body: { "version": "0.1.0-beta.4", "date": "2026-12-21", "summary": "...", "groups": [{ "t": "New", "items": ["..."] }] }.
import { env } from 'cloudflare:workers';
import { HttpError, handle, reply } from '../../lib/registry/errors.js';
import { githubKeys, verifyGithubToken } from '../../lib/registry/github-oidc.js';
import { listReleases, publishRelease } from '../../lib/registry/releases.js';

export const prerender = false;

export const GET = ({ url }) => handle(async () => reply({ releases: await listReleases(env.DB, { limit: url.searchParams.get('limit') }) }, 200, { 'cache-control': 'public, max-age=60' }));

export const POST = ({ request }) => handle(async () => {
  const token = (request.headers.get('authorization') || '').replace(/^Bearer\s+/i, '');
  const claims = await verifyGithubToken(token, { keys: await githubKeys() });
  if (Number(request.headers.get('content-length') || 0) > 64 * 1024) throw new HttpError(413, 'The release notes are too large.');
  let entry; try { entry = await request.json(); } catch { throw new HttpError(400, 'The body must be JSON with the version, summary and groups.'); }
  const done = await publishRelease(env.DB, claims, entry);
  return reply(done, done.created ? 201 : 200);
});
