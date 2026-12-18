// The site on Cloudflare Workers: the pages are built ahead (static files), and the apps list API runs on demand with a D1 database.
// Deploy with `npm run deploy` (cf deploy). Database tables: migrations/, applied with `npm run db:migrate`.
import { bindings, defineConfig } from 'cf/config';
import * as entrypoint from '@astrojs/cloudflare/entrypoints/server' with { type: 'cf-worker' };

export default defineConfig({
	worker: {
		name: 'sqiril-copilot-site',
		compatibilityDate: '2026-12-16',
		compatibilityFlags: ['global_fetch_strictly_public'],
		entrypoint,
		env: {
			ASSETS: bindings.assets(),
			DB: bindings.d1({ name: 'sqiril-apps' }),
		},
		observability: {
			enabled: true,
		},
	},
});
