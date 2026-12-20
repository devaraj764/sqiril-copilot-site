# The live database: backups and undoing a change

The site's data (the apps, guides and plugins catalog, makers, publishers and download counts) is one Cloudflare D1 database. Pushing to
`main` runs the deploy workflow, which applies any new file in `migrations/` to it. This page says how to go back when a change was wrong.

## Backups: nothing to turn on

D1 **Time Travel** is always on. It keeps a restore point for every minute, at no cost: **the last 7 days on the Workers Free plan, the last
30 days on Workers Paid.** Anything older cannot be restored. For longer-term copies, export the database to R2 on a schedule (not set up).

## Before every deploy

The deploy workflow runs `npm run db:bookmark` just before it applies database changes. Open the run on GitHub, then **Summary**: it lists
the database bookmark from that moment and the exact command that goes back to it. That is the point just before the deploy's changes.

By hand, any time (needs the Cloudflare credentials in your environment, for example from `.env`):

    npm run db:bookmark

## Undoing a bad change

1. **Decide the point.** The bookmark from the deploy's summary (best), or a time before the problem started.
2. **Preview it.** Add `--dry-run` to see the request without sending it.
3. **Restore.** This **overwrites the database in place**: every change since that point is lost, new makers, publishes and download counts
   included. Stop publishing while you do it.

       npx cf d1 time-travel restore c893b051-1508-4b35-9e30-10395f47f1b9 --bookmark <the bookmark>

   (`--timestamp <time>` also works when you have a time and no bookmark.)
4. **Note the answer.** The restore prints the bookmark the database had just before it. Keep it: it is the way back if the restore itself was a
   mistake. `restore` to that bookmark undoes the restore.
5. **Fix the cause before the next push.** A migration that was applied and recorded is not run again. If you restored to before it, the next
   deploy runs it again, so fix or remove the file in `migrations/` first, or the same change lands again.

## Rules for a migration

- Only add files (`0006_name.sql`): never edit one that has been deployed.
- Prefer adding things (a column with a default, a new table). Dropping or rewriting data is the case where a restore costs the most.
- Try it first on the local database: stop `npm run dev`, then `npm run db:local`.
- The tests (`npm test`) build the database from the same files, so a broken migration fails there before it is deployed.
