-- The Sqiril catalog: apps, site guides and plugins that Sqiril downloads from this site. Each item is built and released in its own GitHub
-- repo; the release workflow publishes it here (POST /api/publish). Makers sign in with GitHub to register the repos they publish from.

-- Makers: people who publish, signed in with GitHub. Sqiril downloads without an account; nothing about the people using Sqiril is kept.
CREATE TABLE users (
  id INTEGER PRIMARY KEY,                     -- the GitHub account number (never changes, unlike the login)
  login TEXT NOT NULL UNIQUE,                 -- GitHub login, lower case
  name TEXT NOT NULL DEFAULT '',
  avatar_url TEXT NOT NULL DEFAULT '',
  role TEXT NOT NULL DEFAULT 'maker' CHECK (role IN ('maker', 'admin')),  -- an admin can register any repo
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  last_login_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- Signed-in browser sessions. The cookie holds a random token; only its SHA-256 is stored. github_token is the OAuth token from sign-in
-- (no scopes: it can only read public data), used to check that a user administers a repo they register; it goes when the session does.
CREATE TABLE sessions (
  id TEXT PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  github_token TEXT NOT NULL DEFAULT '',
  expires_at TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- Repos whose release workflows may publish. A maker adds one from the Account page (they must administer it on GitHub).
CREATE TABLE publishers (
  repo TEXT PRIMARY KEY,                      -- owner/name, lower case
  user_id INTEGER REFERENCES users(id),       -- who registered it
  added_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- One row per item. The first repo to publish a kind and id owns it; only that repo can publish new versions.
CREATE TABLE items (
  kind TEXT NOT NULL CHECK (kind IN ('app', 'guide', 'plugin')),
  id TEXT NOT NULL,
  repo TEXT NOT NULL,
  name TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  author TEXT NOT NULL DEFAULT '',
  license TEXT NOT NULL DEFAULT '',
  homepage TEXT NOT NULL DEFAULT '',
  icon TEXT NOT NULL DEFAULT '',              -- a data: address
  latest TEXT NOT NULL,                       -- the newest version
  listed INTEGER NOT NULL DEFAULT 1,          -- 0 hides the item without deleting it
  downloads INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (kind, id)
);

-- Every published version. A version never changes once published; a bad one is withdrawn (yanked = 1) and a new one published.
CREATE TABLE versions (
  kind TEXT NOT NULL,
  item_id TEXT NOT NULL,
  version TEXT NOT NULL,
  source_url TEXT NOT NULL,                   -- the zip on the item's GitHub release
  sha256 TEXT NOT NULL,
  size INTEGER NOT NULL,
  min_sqiril TEXT NOT NULL DEFAULT '',
  tag TEXT NOT NULL DEFAULT '',
  run_id TEXT NOT NULL DEFAULT '',            -- the GitHub Actions run that published it
  yanked INTEGER NOT NULL DEFAULT 0,
  published_at TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (kind, item_id, version),
  FOREIGN KEY (kind, item_id) REFERENCES items(kind, id)
);

CREATE INDEX sessions_user ON sessions(user_id);
CREATE INDEX publishers_user ON publishers(user_id);

-- The maintainer, and the repo File tools is released from.
INSERT INTO users (id, login, role) VALUES (36478023, 'devaraj764', 'admin');
INSERT INTO publishers (repo, user_id) VALUES ('devaraj764/sqiril-file-tools', 36478023);
