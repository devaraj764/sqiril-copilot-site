// The part of D1's API the catalog uses, over node:sqlite, with the tables from migrations/.
import fs from 'node:fs';
import { DatabaseSync } from 'node:sqlite';

export function d1(sqlite) {
  const stmt = (sql, args = []) => ({
    bind: (...a) => stmt(sql, a),
    first: async () => sqlite.prepare(sql).get(...args) ?? null,
    all: async () => ({ results: sqlite.prepare(sql).all(...args) }),
    run: async () => { const r = sqlite.prepare(sql).run(...args); return { meta: { changes: Number(r.changes) } }; },
    _run: () => sqlite.prepare(sql).run(...args),
  });
  return {
    prepare: (sql) => stmt(sql),
    batch: async (list) => { sqlite.exec('BEGIN'); try { for (const s of list) s._run(); sqlite.exec('COMMIT'); } catch (e) { sqlite.exec('ROLLBACK'); throw e; } },
  };
}

/** A new in-memory database with migrations/0001 (and 0002, File tools 0.1.0, 0004, the editors as Coming soon, and 0006, their icons, when `seed`), plus 0003, 0005, 0007 (what an app opens) and 0008 (the plugins that are pointers) always. */
export function freshDb({ seed = false } = {}) {
  const sqlite = new DatabaseSync(':memory:');
  sqlite.exec('PRAGMA foreign_keys = ON');
  sqlite.exec(fs.readFileSync(new URL('../../migrations/0001_registry.sql', import.meta.url), 'utf8'));
  if (seed) sqlite.exec(fs.readFileSync(new URL('../../migrations/0002_file_tools.sql', import.meta.url), 'utf8'));
  sqlite.exec(fs.readFileSync(new URL('../../migrations/0003_status.sql', import.meta.url), 'utf8'));
  sqlite.exec(fs.readFileSync(new URL('../../migrations/0005_yank_note.sql', import.meta.url), 'utf8'));
  if (seed) sqlite.exec(fs.readFileSync(new URL('../../migrations/0004_coming_soon.sql', import.meta.url), 'utf8'));
  if (seed) sqlite.exec(fs.readFileSync(new URL('../../migrations/0006_editor_icons.sql', import.meta.url), 'utf8'));
  sqlite.exec(fs.readFileSync(new URL('../../migrations/0007_opens.sql', import.meta.url), 'utf8'));
  sqlite.exec(fs.readFileSync(new URL('../../migrations/0008_plugin_servers.sql', import.meta.url), 'utf8'));
  if (seed) sqlite.exec(fs.readFileSync(new URL('../../migrations/0010_hide_slides.sql', import.meta.url), 'utf8'));
  sqlite.exec(fs.readFileSync(new URL('../../migrations/0009_releases.sql', import.meta.url), 'utf8'));
  return { db: d1(sqlite), sqlite };
}
