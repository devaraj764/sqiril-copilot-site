// GET /api/apps, /api/guides, /api/mcp-servers (/api/plugins still answers): every listed item of that kind.
import { env } from 'cloudflare:workers';
import { handle, reply } from '../../../lib/registry/errors.js';
import { kindOf, list } from '../../../lib/registry/registry.js';

export const prerender = false;
export const GET = ({ params }) => handle(async () => {
  const kind = kindOf(params.kind);
  return reply({ [params.kind]: await list(env.DB, kind) }, 200, { 'cache-control': 'public, max-age=60' });
});
