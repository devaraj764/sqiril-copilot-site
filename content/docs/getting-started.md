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
| **Control panel** | A web page the core serves, for the Brain, site packs, connectors, settings and chats. |
| **Chrome extension** | The chat side panel, and the bridge that acts on your tabs. |

## What you need

- Chrome or Chromium.
- Node.js 24 or newer (`node --version`).
- One coding agent installed and signed in: Claude Code, Codex, Antigravity or OpenCode. Sqiril uses that app's own sign-in or subscription.

## Install

```sh
npm install -g sqiril-copilot
sqiril-copilot
```

You can also run it once with `npx sqiril-copilot`. The first start opens the control panel on an install guide, and copies the extension to `~/.sqiril-copilot/extension`.

## Add the extension

1. Run `sqiril-copilot extension`. It prints the extension folder.
2. In Chrome open `chrome://extensions` and turn on **Developer mode**.
3. Press **Load unpacked** and choose that folder.

{: .note }
Chrome 156 ignores the `--load-extension` flag, so this manual step is needed for now.

## Pair

The control panel shows a pairing token. Click the Sqiril icon in Chrome, paste the token and press **Pair**. The panel then shows **connected**. The token lives in `~/.sqiril-copilot/token` and only the extension you paired can use the core.

## Your first task

Open the side panel (click the Sqiril icon) and type what you want, for example *"What is this page about?"* or *"Find the cheapest direct flight to Lisbon on the 14th."* You watch every action appear in the chat as it happens. Anything that sends, buys or deletes asks first. More in [Using the Copilot]({% link user/copilot.md %}).
