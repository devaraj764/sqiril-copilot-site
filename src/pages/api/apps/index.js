// GET /api/apps: every listed app, newest version of each.
import { env } from 'cloudflare:workers';
import { handle, reply } from '../../../lib/registry/errors.js';
import { list } from '../../../lib/registry/registry.js';

export const prerender = false;
export const GET = () => handle(async () => reply({ apps: await list(env.DB) }, 200, { 'cache-control': 'public, max-age=60' }));
