// The feed: small things Sqiril reads from this site so they can change without a new Sqiril release (GET /feed.json).
//   notices     short messages shown to everyone (an outage, a security note); each can be limited to Sqiril versions and end on a date
//   headsUp     sites whose rules limit automation: a note shown to the person, nothing is blocked
//   tryAsking   the example requests shown when Sqiril is set up
//   withdrawn   released versions that must not be used (from the database: a version marked yanked), with the reason
// The first three are in src/data/feed.json, so a change is reviewed in git and goes live with the next deploy. Withdrawn comes from the
// database, so withdrawing a version takes effect straight away. Sqiril checks everything it reads and keeps a copy of its own to fall back on.
export async function feed(db, fixed) {
  const { results } = await db.prepare('SELECT kind, item_id, version, yank_note FROM versions WHERE yanked = 1 ORDER BY kind, item_id, version').all();
  return {
    version: 1,
    notices: Array.isArray(fixed?.notices) ? fixed.notices : [],
    headsUp: Array.isArray(fixed?.headsUp) ? fixed.headsUp : [],
    tryAsking: Array.isArray(fixed?.tryAsking) ? fixed.tryAsking : [],
    withdrawn: results.map((r) => ({ kind: r.kind, id: r.item_id, version: r.version, note: r.yank_note })),
  };
}
