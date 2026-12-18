// GET /api/apps/<id>: one app with all its versions, newest first.
import { env } from 'cloudflare:workers';
import { handle, reply } from '../../../lib/registry/errors.js';
import { app } from '../../../lib/registry/registry.js';

export const prerender = false;
export const GET = ({ params }) => handle(async () => reply(await app(env.DB, params.id), 200, { 'cache-control': 'public, max-age=60' }));
