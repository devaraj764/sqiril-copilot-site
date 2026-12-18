// GET /apps/download/<id>-<version>.zip: sends the download on to the app's GitHub release. Sqiril checks the zip against the SHA-256 in the list.
import { env } from 'cloudflare:workers';
import { handle } from '../../../lib/registry/errors.js';
import { download } from '../../../lib/registry/registry.js';

export const prerender = false;
export const GET = ({ params }) => handle(async () => Response.redirect(await download(env.DB, params.file), 302));
