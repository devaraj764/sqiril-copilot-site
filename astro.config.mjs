// The Sqiril Copilot site: a landing page and a download page (src/pages, Tailwind with the app's design tokens) and the docs
// (Starlight, themed to match). Docs pages come from content/docs, (see
// scripts/sync-docs.mjs), copied in when the site starts or builds, and again whenever a docs file changes while `npm run dev` runs.
// DOCS_SITE / DOCS_BASE set the address when it is published. The apps list (src/lib/registry) needs the site at the root of its address.
import fs from 'node:fs';
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import tailwindcss from '@tailwindcss/vite';
import cloudflare from '@astrojs/cloudflare';
import { sync, DOCS, VERSION as version } from './scripts/sync-docs.mjs';

const base = process.env.DOCS_BASE || '/';
// Visit counter (GoatCounter: free, no cookies, no personal data). Put your counter's code in content/analytics.json, or set
// SQIRIL_GOATCOUNTER when building. Empty means no counter and no script on any page.
const counter = (process.env.SQIRIL_GOATCOUNTER || JSON.parse(fs.readFileSync(new URL('./content/analytics.json', import.meta.url), 'utf8')).goatcounter || '').trim();
const sidebar = sync({ base });

/** Re-copies the docs when one changes during `astro dev`. */
const watchDocs = {
  name: 'sqiril-watch-docs',
  hooks: {
    'astro:server:setup': ({ server }) => {
      server.watcher.add(DOCS);
      const again = (f) => { if (f.startsWith(DOCS) && f.endsWith('.md')) sync({ base, quiet: true }); };
      for (const ev of ['change', 'add', 'unlink']) server.watcher.on(ev, again);
    },
  },
};

export default defineConfig({
  site: process.env.DOCS_SITE || 'https://sqiril-copilot-site.akshara-sms.workers.dev',
  base,
  // Pages are built ahead; the apps list API (src/pages/api, apps-index.json) runs on Cloudflare Workers with a D1 database.
  // Images are made at build time and nothing uses sessions, so the adapter adds no Images or KV binding.
  adapter: cloudflare({ imageService: 'compile' }),
  session: false,
  vite: {
    plugins: [tailwindcss()],
    define: { 'import.meta.env.SQIRIL_VERSION': JSON.stringify(version), 'import.meta.env.SQIRIL_GOATCOUNTER': JSON.stringify(counter) },
  },
  integrations: [
    starlight({
      title: 'Sqiril Copilot',
      description: 'An AI copilot for the Chrome you already use: it does real work on websites while you watch, remembers what matters, and asks before anything risky.',
      logo: { light: './src/assets/lockup-light.svg', dark: './src/assets/lockup-dark.svg', replacesTitle: true },
      favicon: '/favicon.svg',
      customCss: ['@fontsource-variable/geist', '@fontsource-variable/geist-mono', './src/styles/theme.css'],
      components: { SocialIcons: './src/components/DocsHeaderLinks.astro' },
      // Code blocks are styled in theme.css: any expressiveCode option here makes pages link a code stylesheet the build does not write.
      lastUpdated: false,
      head: counter ? [{ tag: 'script', attrs: { async: true, src: '//gc.zgo.at/count.js', 'data-goatcounter': `https://${counter}.goatcounter.com/count` } }] : [],
      sidebar,
    }),
    watchDocs,
  ],
});
