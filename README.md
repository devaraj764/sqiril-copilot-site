# Sqiril Copilot website

The public site for Sqiril Copilot: landing page, features, download page and docs (Astro + Starlight). Meant for GitHub Pages at
https://devaraj764.github.io/sqiril-copilot-site/. It is a copy of the Sqiril Browser site, rewritten for the Copilot.

## What lives where

- `src/pages`: landing, features and install pages. `src/layouts/Site.astro` is the header and footer.
- `src/data/site.mjs`: version, requirements and the install steps shown on the install page.
- `content/docs`: the docs (markdown with simple front matter; `parent` and `nav_order` build the sidebar). `scripts/sync-docs.mjs`
  copies them into `src/content/docs` (generated, git-ignored) when the site starts or builds.
- `content/version.json`: the Copilot version the pages name. Keep it equal to `package.json` in the app repo.

## Working on it

```sh
npm install
npm run dev      # http://localhost:4321, docs reload as you edit content/docs
npm run build    # static site in dist/
npm test
```

Keep the claims in the pages in step with the app: the install steps, the Hybrid Brain model sizes and numbers, and what the Copilot can and cannot do.
