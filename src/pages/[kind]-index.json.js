// GET /apps-index.json, /guides-index.json, /plugins-index.json: the lists Sqiril reads. Newest version of each item.
import { env } from 'cloudflare:workers';
import { handle, reply } from '../lib/registry/errors.js';
import { index, kindOf } from '../lib/registry/registry.js';

export const prerender = false;
export const GET = ({ params, url }) => handle(async () => reply(await index(env.DB, kindOf(params.kind), url.origin), 200, { 'cache-control': 'public, max-age=60' }));
