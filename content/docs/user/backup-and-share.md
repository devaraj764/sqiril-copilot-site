---
title: Backup, updates and problem reports
parent: User guide
nav_order: 13
---

# Backup, updates and problem reports
{: .no_toc }

1. TOC
{:toc}

Open **Settings** › **Updates & data**. It has three parts: Updates, Move your data and Problem reports. This page also says where your data lives.

## Where your data lives

Everything is in one folder on your computer: `~/.sqiril-copilot`. If the `SQIRIL_DATA` environment variable is set, that folder is used instead. Inside:

- `sqiril.db`: the Brain, settings, and usage totals.
- `site-packs/`: one folder per website, with its guide, maps, tips and shortcuts.
- `recordings/`: what you [showed the Copilot]({% link user/show-me.md %}).
- `my-files/`: the files in [My files]({% link user/my-files.md %}).
- `schedules.json` and `watches.json`: reminders and page watchers.
- `activity.jsonl`: the activity log.
- `problems.json`: recorded problems.
- `apps/`, `mcp-servers.json` and `connectors.json`: apps you installed from a folder, MCP servers and connector keys.

Back up by copying the folder after choosing **Quit** from the tray icon. Chats are in the database, too. See [Safety and privacy]({% link user/safety.md %}).

## Move your data

**Export** saves your Brain to one JSON file, `sqiril-export.json`, in your downloads. **Import** loads one from another computer.

It contains saved pages and notes, documents, tips about sites, entities, their keywords and the relations between them (including pinned status). It does not contain passwords or sign-ins. It does not contain your My files, recordings, reminders, watchers, settings, usage or chat history, so copy the folder if you want those.

Import adds to what you already have, skips rows it cannot read, and accepts only files made by Sqiril. The page shows how many items were imported.

## Updates

The app updates itself. Each time it starts it checks GitHub for a newer version, and if there is one it asks: **Install and restart**, or **Later**. Updates are signed, and the app checks the signature before installing. Your data and settings are kept.

To check at any time, choose **Check for updates** from the Sqiril Copilot icon in the tray (the menu bar on a Mac). If the extension changed, reload it in `chrome://extensions` afterwards.

## Problem reports

The app keeps a short list of its own crashes and errors, at most 20, newest first, with repeats counted. It is not a log of the pages you visit.

Personal details are removed before an entry is stored: your home folder becomes `~`, email addresses become `<email>`, web addresses keep only the site (no path or query), and long tokens become `<token>`. Each entry keeps at most 8 lines of stack.

**Nothing is sent unless you report it.** Use **Show** to read the list, the bin icon to clear it, and the box to describe what you were doing. **Report on GitHub** opens a prefilled issue with your note, the Copilot version, your operating system and the recorded problems. You read it in your browser and submit it yourself. Very long reports are shortened so the link fits.

## Maintenance

The **Memory** tab of **Brain & memory** has **Tidy up memory** (merges duplicates and tidies the graph) and **Delete everything**, which empties the Brain. Site packs has per-site delete buttons. See [The Brain]({% link user/brain.md %}).

For setup problems, open **Health & activity** in the control panel. See [Troubleshooting]({% link user/troubleshooting.md %}).
