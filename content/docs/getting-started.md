---
title: Getting started
nav_order: 2
description: Install Sqiril Copilot, add the Chrome extension, pair it and ask for your first task.
---

# Getting started
{: .no_toc }

1. TOC
{:toc}

Sqiril Copilot works in the Chrome you already use, so your sign-ins (Google included) already work. It has three parts that run on your computer:

| Part | What it is |
|---|---|
| **Core** | A local program that runs the agent, remembers things and talks to Chrome. It listens on `127.0.0.1` only. |
| **Control panel** | A web page the core serves, for the Brain, memory, reminders, site packs, connectors, models and settings. |
| **Chrome extension** | The chat side panel, and the bridge that acts on your tabs. |

## What you need

- Chrome or Chromium.
- One coding agent installed and signed in: Claude Code, Codex, Gemini CLI, Antigravity or OpenCode. Sqiril uses that app's own sign-in or subscription.

## Install

Mac or Linux (Terminal):

```sh
curl -fsSL https://devaraj764.github.io/sqiril-copilot-site/install.sh | sh
```

Windows (PowerShell):

```powershell
irm https://devaraj764.github.io/sqiril-copilot-site/install.ps1 | iex
```

The installer fetches Node.js for you if your computer does not have it, downloads Sqiril Copilot (about 1 MB), sets up the `sqiril-copilot` command and starts it. To start it again later, run `sqiril-copilot start`.

`start` runs it in the background and gives the terminal back. The first start opens the control panel on the **Get started** guide (in Chrome when it is installed, otherwise in your default browser), and copies the extension to `~/.sqiril-copilot/extension`. The guide walks through the extension, choosing your coding agent, the Brain and optional connections.

## Keep it running

The chat in Chrome works while Sqiril Copilot runs.

| Command | What it does |
|---|---|
| `sqiril-copilot start` | Runs it in the background |
| `sqiril-copilot stop` | Stops it |
| `sqiril-copilot status` | Running or not, the port, whether Chrome is connected |
| `sqiril-copilot restart` | Stops and starts it |
| `sqiril-copilot update` | Installs the newest version from GitHub and restarts it (`--force` reinstalls the same one) |
| `sqiril-copilot logs` | Its recent output (`-f` keeps following) |
| `sqiril-copilot autostart on` | Starts it whenever you log in (`off` undoes it) |
| `sqiril-copilot` | Runs it in this terminal instead; Ctrl+C stops it |

Start at login uses your system's own way: a systemd user service on Linux, a LaunchAgent on macOS, the Startup folder on Windows. No admin rights are needed. The **Get started** guide has the same switch. It needs an installed copy, not `npx`.

## Add the extension

1. Run `sqiril-copilot extension`. It prints the extension folder.
2. In Chrome open `chrome://extensions` and turn on **Developer mode**.
3. Press **Load unpacked** and choose that folder.

{: .note }
Chrome 156 ignores the `--load-extension` flag, so this manual step is needed for now.

## Pair

Usually there is nothing to do. With the control panel open in Chrome, the extension pairs by itself as soon as it is loaded, and the guide's *Add the extension to Chrome* step turns green: **Paired**. If it does not, reload the control panel page, or use **Pair by hand instead**: click the Sqiril icon in Chrome, paste the pairing token and press **Pair**. The panel then shows **connected**. The token lives in `~/.sqiril-copilot/token` and only the extension you paired can use the core.

## Your first task

Open the side panel (click the Sqiril icon) and type what you want, for example *"What is this page about?"* or *"Find the cheapest direct flight to Lisbon on the 14th."* You watch every action appear in the chat as it happens. Anything that sends, buys or deletes asks first. More in [Using the Copilot]({% link user/copilot.md %}).
