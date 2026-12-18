-- The Sqiril apps list. An app's GitHub release workflow publishes each version here (POST /api/publish); Sqiril reads /apps-index.json.

-- Repos whose release workflows may publish apps. Add one with:  cf d1 query <database id> --sql "INSERT INTO publishers (repo) VALUES ('owner/name')"
CREATE TABLE publishers (
  repo TEXT PRIMARY KEY,                      -- owner/name, lower case
  added_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- One row per app. The first repo to publish an id owns it; only that repo can publish new versions.
CREATE TABLE apps (
  id TEXT PRIMARY KEY,
  repo TEXT NOT NULL,
  name TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  author TEXT NOT NULL DEFAULT '',
  license TEXT NOT NULL DEFAULT '',
  homepage TEXT NOT NULL DEFAULT '',
  icon TEXT NOT NULL DEFAULT '',              -- a data: address, as in app.json's built entry
  latest TEXT NOT NULL,                       -- the newest version that is not withdrawn
  listed INTEGER NOT NULL DEFAULT 1,          -- 0 hides the app from the list without deleting it
  downloads INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- Every published version. Versions never change once published; a bad one is withdrawn (yanked = 1) and a new one published.
CREATE TABLE versions (
  app_id TEXT NOT NULL REFERENCES apps(id),
  version TEXT NOT NULL,
  source_url TEXT NOT NULL,                   -- the zip on the app's GitHub release
  sha256 TEXT NOT NULL,
  size INTEGER NOT NULL,
  min_sqiril TEXT NOT NULL DEFAULT '',
  tag TEXT NOT NULL DEFAULT '',
  run_id TEXT NOT NULL DEFAULT '',            -- the GitHub Actions run that published it
  yanked INTEGER NOT NULL DEFAULT 0,
  published_at TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (app_id, version)
);

INSERT INTO publishers (repo) VALUES ('devaraj764/sqiril-file-tools');
