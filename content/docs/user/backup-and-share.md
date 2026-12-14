---
title: Backup, updates and problem reports
parent: User guide
nav_order: 11
---

# Backup, updates and problem reports
{: .no_toc }

1. TOC
{:toc}

Open **Updates & data** in the System group. It has three parts: Updates, Move your data and Problem reports. This page also says where your data lives.

## Where your data lives

Everything is in one folder on your computer: `~/.sqiril-copilot`. If the `SQIRIL_DATA` environment variable is set, that folder is used instead. Inside:

- `sqiril.db`: the Brain, settings, and usage totals.
- `site-packs/`: one folder per website, with its flows, shortcuts and tips.
- `recordings/`: what you recorded.
- `my-files/`: the files in [My files]({% link user/my-files.md %}).
- `schedules.json` and `watches.json`: reminders and page watchers.
- `activity.jsonl`: the activity log.
- `problems.json`: recorded problems.
- `flow-run.json`: an unfinished flow, for Resume.

Back up by copying the folder while the Copilot is stopped. Chats are in the database, too. See [Safety and privacy]({% link user/safety.md %}).

## Move your data

**Export** saves your Brain to one JSON file, `sqiril-export.json`, in your downloads. **Import** loads one from another computer.

It contains saved pages and notes, documents, tips about sites, entities, their keywords and the relations between them (including pinned status). It does not contain passwords or sign-ins. It does not contain your My files, recordings, reminders, watchers, settings, usage or chat history, so copy the folder if you want those.

Import adds to what you already have, skips rows it cannot read, and accepts only files made by Sqiril. The page shows how many items were imported.

## Updates

When you open the control panel, the Copilot asks GitHub which release is newest (it fetches only the version number) and asks again every 12 hours while the panel stays open. If a newer one exists, **Updates & data** in the side menu shows a **New** badge. **Check now** asks GitHub for the latest version at any time. It shows "You have the latest version" or "Version X is available". The Copilot cannot replace itself while it runs, so when an update is available it shows a command to copy. The command depends on how you installed it. If you used the one-line installer, it is the same installer command again, which keeps your data and settings. If you installed with npm by hand, it is `npm install -g @sqiril/copilot@beta`. Run it, then run `sqiril-copilot restart` and reload the extension in `chrome://extensions`.

## Problem reports

The core keeps a short list of its own crashes and errors, at most 20, newest first, with repeats counted. It is not a log of the pages you visit.

Personal details are removed before an entry is stored: your home folder becomes `~`, email addresses become `<email>`, web addresses keep only the site (no path or query), and long tokens become `<token>`. Each entry keeps at most 8 lines of stack.

**Nothing is sent unless you report it.** Use **Show** to read the list, the bin icon to clear it, and the box to describe what you were doing. **Report on GitHub** opens a prefilled issue with your note, the Copilot version, your operating system and the recorded problems. You read it in your browser and submit it yourself. Very long reports are shortened so the link fits.

## Maintenance

The **Memory** page has **Tidy up memory** (merges duplicates and tidies the graph) and **Delete everything**, which empties the Brain. Site packs has per-site delete buttons. See [The Brain]({% link user/brain.md %}).

For setup problems, open **Health** in the control panel. See [Troubleshooting]({% link user/troubleshooting.md %}).
