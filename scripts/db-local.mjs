// Applies migrations/ to the local database that `npm run dev` uses (.cloudflare/state), the same way `cf d1 migrations apply` records them,
// so the apps API works on this computer before a Cloudflare database exists. Stop `npm run dev` first. Usage: npm run db:local
import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const root = path.resolve(import.meta.dirname, '..');
const dir = path.join(root, '.cloudflare/state/v3/d1/miniflare-D1DatabaseObject');
const files = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith('.sqlite') && f !== 'metadata.sqlite') : [];
if (files.length !== 1) {
  console.error(files.length ? `Found ${files.length} local databases in ${dir}; expected one.` : 'No local database yet: run `npm run dev`, open /api/apps once, stop it, then run this again.');
  process.exit(1);
}
const db = new DatabaseSync(path.join(dir, files[0]));
db.exec('CREATE TABLE IF NOT EXISTS d1_migrations (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT UNIQUE, applied_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP)');
const done = new Set(db.prepare('SELECT name FROM d1_migrations').all().map((r) => r.name));
for (const name of fs.readdirSync(path.join(root, 'migrations')).filter((f) => f.endsWith('.sql')).sort()) {
  if (done.has(name)) continue;
  db.exec('BEGIN');
  try {
    db.exec(fs.readFileSync(path.join(root, 'migrations', name), 'utf8'));
    db.prepare('INSERT INTO d1_migrations (name) VALUES (?)').run(name);
    db.exec('COMMIT');
    console.log(`applied ${name}`);
  } catch (e) { db.exec('ROLLBACK'); console.error(`${name} failed: ${e.message}`); process.exit(1); }
}
console.log('The local database is up to date.');
