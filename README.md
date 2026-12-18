# Sqiril Copilot website

The public site for Sqiril Copilot: landing page, features, download page, docs (Astro + Starlight), and the Sqiril catalog (apps, site guides
and plugins) with its API and makers' accounts. It runs on Cloudflare Workers: the pages are built ahead as static files, and the
catalog runs on demand with a D1 database.

## What lives where

- `src/pages`: landing, features and install pages. `src/layouts/Site.astro` is the header and footer.
- `src/data/site.mjs`: version, requirements and the install steps shown on the install page.
- `content/docs`: the docs (markdown with simple front matter; `parent` and `nav_order` build the sidebar). `scripts/sync-docs.mjs`
  copies them into `src/content/docs` (generated, git-ignored) when the site starts or builds.
- `content/version.json`: the Copilot version the pages name. Keep it equal to `package.json` in the app repo.
- `src/lib/registry`, `src/pages/api`, `src/pages/[kind]-index.json.js`, `src/pages/download`: the catalog of apps, site guides and plugins.
  Items publish themselves from their release workflows (`POST /api/publish`, checked with GitHub's signed Actions token); Sqiril reads
  `/apps-index.json`, `/guides-index.json` and `/plugins-index.json`. The docs page `developer/apps.md` explains it for makers.
- `src/pages/account.astro`, `src/pages/auth`, `src/pages/api/me*`: makers sign in with GitHub and register the repos they publish from.
  Needs a GitHub OAuth app: `GITHUB_CLIENT_ID` and the secret `GITHUB_CLIENT_SECRET`, with the callback `<site>/auth/callback`.
- `migrations/`: the tables (users, sessions, publishers, items, versions), the maintainer as admin, and File tools 0.1.0.
- `cloudflare.config.ts`: the Worker and its `DB` binding.

## Working on it

```sh
npm install
npm run dev        # http://localhost:4321, docs reload as you edit content/docs; the API runs too, on a local database
npm run db:local   # create the tables in that local database (stop npm run dev first; open /api/apps once before the first time)
npm test           # the docs conversion, the download buttons, the catalog and accounts against a real SQLite database
npm run deploy     # build and deploy to Cloudflare (cf deploy); the first deploy creates the D1 database
npx cf d1 migrations apply <database id>   # apply migrations/ to the Cloudflare database
```

Makers register their repos on the Account page. By hand: `npx cf d1 query <database id> --sql "INSERT INTO publishers (repo) VALUES ('owner/name')"`.
Hide an item with `UPDATE items SET listed = 0 WHERE kind = '…' AND id = '…'`, and withdraw one version with
`UPDATE versions SET yanked = 1 WHERE kind = '…' AND item_id = '…' AND version = '…'` (then set `items.latest` to the version that should be served).

Keep the claims in the pages in step with the app: the install steps, the Hybrid Brain model sizes and numbers, and what the Copilot can and cannot do.
