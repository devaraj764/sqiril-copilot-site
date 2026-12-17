---
title: Troubleshooting
parent: User guide
nav_order: 14
---

# Troubleshooting
{: .no_toc }

1. TOC
{:toc}

## The side panel says it is not connected

Check that Sqiril Copilot is running: its icon is in the tray (the menu bar on a Mac). If it is not, open Sqiril Copilot from your applications. The extension connects to the app by itself. If it still does not, open **Health & activity** in the app: it checks Chrome and the extension and shows a fix for each problem.

## The Connect button seems to do nothing

Chrome opens the side panel only after a click in Chrome. Click the Sqiril icon in Chrome's toolbar; it shows a small "1" when a request is waiting.

## The extension will not load from the command line

Chrome 156 ignores `--load-extension`. Use `chrome://extensions` › Developer mode › **Load unpacked**.

## It ignores a tab

It only acts on tabs it opened or tabs you pressed **Allow** on.

## It cannot find an agent

Install Claude Code, Codex, Gemini CLI, Antigravity or OpenCode, open it once in a terminal and sign in, then reopen **Models & agents**. Or choose a model API there and enter an address, key and model.

## Search does not find a note by meaning

Hybrid Brain is optional. Install it on the **Memory** tab of **Brain & memory**, in the Hybrid Brain card. After turning it on, items are indexed in the background; the card shows **Indexing…** until it finishes.

## Hybrid Brain's first search is slow

The model unloads after idle time. Choose a longer time or **Always loaded** in the memory setting.

## Where things are

| What | Where |
|---|---|
| Your data (database, site packs, files, keys) | `~/.sqiril-copilot` (the home folder of your user, on every system) |
| Extension folder to load in Chrome | `~/.sqiril-copilot/extension` (the setup shows it, with a **Show the folder** button) |
| The app's log | `~/.sqiril-copilot/core.log` |
| Screenshots | `~/Pictures/Sqiril Copilot` |
