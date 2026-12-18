// GET /apps-index.json: the list Sqiril's Apps page reads (set SQIRIL_APPS_INDEX to this address, or make it Sqiril's default).
import { env } from 'cloudflare:workers';
import { handle, reply } from '../lib/registry/errors.js';
import { index } from '../lib/registry/registry.js';

export const prerender = false;
export const GET = ({ url }) => handle(async () => reply(await index(env.DB, url.origin), 200, { 'cache-control': 'public, max-age=60' }));
