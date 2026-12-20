// GET /feed.json: see src/lib/registry/feed.js.
import { env } from 'cloudflare:workers';
import fixed from '../data/feed.json';
import { handle, reply } from '../lib/registry/errors.js';
import { feed } from '../lib/registry/feed.js';

export const prerender = false;
export const GET = () => handle(async () => reply(await feed(env.DB, fixed), 200, { 'cache-control': 'public, max-age=300' }));
