// The Sqiril Copilot site: a landing page and a download page (src/pages, Tailwind with the app's design tokens) and the docs
// (Starlight, themed to match). Docs pages come from content/docs, (see
// scripts/sync-docs.mjs), copied in when the site starts or builds, and again whenever a docs file changes while `npm run dev` runs.
// DOCS_SITE / DOCS_BASE set the address when it is published, e.g. DOCS_SITE=https://devaraj764.github.io DOCS_BASE=/sqiril-copilot-site/
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import tailwindcss from '@tailwindcss/vite';
import { sync, DOCS, VERSION as version } from './scripts/sync-docs.mjs';

const base = process.env.DOCS_BASE || '/';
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
  site: process.env.DOCS_SITE || 'https://devaraj764.github.io',
  base,
  vite: {
    plugins: [tailwindcss()],
    define: { 'import.meta.env.SQIRIL_VERSION': JSON.stringify(version) },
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
      sidebar,
    }),
    watchDocs,
  ],
});
