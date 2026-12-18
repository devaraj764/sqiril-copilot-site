// GET /api/<kind>/<id>: one item with all its versions, newest first.
import { env } from 'cloudflare:workers';
import { handle, reply } from '../../../lib/registry/errors.js';
import { item, kindOf } from '../../../lib/registry/registry.js';

export const prerender = false;
export const GET = ({ params }) => handle(async () => reply(await item(env.DB, kindOf(params.kind), params.id), 200, { 'cache-control': 'public, max-age=60' }));
