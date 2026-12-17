---
title: Troubleshooting
parent: User guide
nav_order: 12
---

# Troubleshooting
{: .no_toc }

1. TOC
{:toc}

## The panel says it is not connected

Check that Sqiril Copilot is running (its icon is in the tray, or the menu bar on a Mac; if it is not there, open Sqiril Copilot from your applications), then open the control panel in Chrome: the extension pairs again by itself. If it was paired with another copy of Sqiril, press **Pair this Chrome** on the *Add the extension to Chrome* step of **Get started**, or use *Pair by hand instead* there.

## The Connect button seems to do nothing

Chrome opens the side panel only after a click in Chrome. Click the Sqiril icon in Chrome's toolbar; it shows a small "1" when a request is waiting.

## The extension will not load from the command line

Chrome 156 ignores `--load-extension`. Use `chrome://extensions` › Developer mode › **Load unpacked**.

## It ignores a tab

It only acts on tabs it opened or tabs you pressed **Allow** on.

## It cannot find an agent

Install Claude Code, Codex, Gemini CLI, Antigravity or OpenCode, open it once in a terminal and sign in, then press **Check again** in **Settings**. Or choose **Model API** in **Settings** and enter an address, key and model.

## Search does not find a note by meaning

Hybrid Brain is optional. Install it on the **Memory** page, in the Hybrid Brain card. After turning it on, items are indexed in the background; the card shows **Indexing…** until it finishes.

## Hybrid Brain's first search is slow

The model unloads after idle time. Choose a longer time or **Always loaded** in the memory setting.

## Linux, macOS and Windows

Sqiril Copilot is a Node program and a Chrome extension, so it runs wherever Node 24 and Chrome do. The tests themselves are the same everywhere: they run in Chrome, and the markdown format has no paths, shells or operating-system details.

{: .warning }
Only the Linux and Chrome combination is described here from the code. Other systems are expected to work but have not been checked for this guide.

### What differs

| Area | Where |
|---|---|
| Data folder (token, database, extension copy) | `~/.sqiril-copilot` (the home folder of your user, on every system) |
| Extension folder to load in Chrome | `~/.sqiril-copilot/extension` (the setup shows it, with a **Show the folder** button) |
| Failure screenshots and `Screenshot` steps | `~/Pictures/Sqiril Copilot` |
| Opening the control panel | `xdg-open` on Linux, `open` on macOS, `start` on Windows |

### Known gaps

- **File pickers and native dialogs** are not driven by test sentences.
- **Chrome has to be open and connected** whenever a test runs. See [Running in CI]({% link developer/ci.md %}).
