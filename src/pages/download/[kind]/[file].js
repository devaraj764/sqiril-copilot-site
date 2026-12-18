// GET /download/<kind>/<id>-<version>.zip: sends the download on to the item's GitHub release. Sqiril checks the zip against the SHA-256 in the list.
import { env } from 'cloudflare:workers';
import { handle } from '../../../lib/registry/errors.js';
import { download, kindOf } from '../../../lib/registry/registry.js';

export const prerender = false;
export const GET = ({ params }) => handle(async () => Response.redirect(await download(env.DB, kindOf(params.kind), params.file), 302));
