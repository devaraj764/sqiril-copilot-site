# Sqiril Copilot website

The public site for Sqiril Copilot: landing page, features, download page, docs (Astro + Starlight), and the Sqiril apps list with its
API. It runs on Cloudflare Workers: the pages are built ahead as static files, and the apps list runs on demand with a D1 database.

## What lives where

- `src/pages`: landing, features and install pages. `src/layouts/Site.astro` is the header and footer.
- `src/data/site.mjs`: version, requirements and the install steps shown on the install page.
- `content/docs`: the docs (markdown with simple front matter; `parent` and `nav_order` build the sidebar). `scripts/sync-docs.mjs`
  copies them into `src/content/docs` (generated, git-ignored) when the site starts or builds.
- `content/version.json`: the Copilot version the pages name. Keep it equal to `package.json` in the app repo.
- `src/lib/registry`, `src/pages/api`, `src/pages/apps-index.json.js`, `src/pages/apps/download`: the apps list. Apps publish themselves from
  their release workflows (`POST /api/publish`, checked with GitHub's signed Actions token); Sqiril reads `/apps-index.json`. The docs page
  `developer/apps.md` explains it for app makers.
- `migrations/`: the database tables, and File tools 0.1.0, which was released before the list existed.
- `cloudflare.config.ts`: the Worker and its `DB` binding.

## Working on it

```sh
npm install
npm run dev        # http://localhost:4321, docs reload as you edit content/docs; the API runs too, on a local database
npm run db:local   # create the tables in that local database (stop npm run dev first; open /api/apps once before the first time)
npm test           # the docs conversion, the download buttons, and the apps list against a real SQLite database
npm run deploy     # build and deploy to Cloudflare (cf deploy); the first deploy creates the D1 database
npx cf d1 migrations apply <database id>   # apply migrations/ to the Cloudflare database
```

Let a new repo publish apps by adding it to the publishers list: `npx cf d1 query <database id> --sql "INSERT INTO publishers (repo) VALUES ('owner/name')"`.
Hide an app with `UPDATE apps SET listed = 0 WHERE id = '…'`, and withdraw one version with `UPDATE versions SET yanked = 1 WHERE app_id = '…' AND version = '…'`
(then set `apps.latest` to the version that should be served).

Keep the claims in the pages in step with the app: the install steps, the Hybrid Brain model sizes and numbers, and what the Copilot can and cannot do.
