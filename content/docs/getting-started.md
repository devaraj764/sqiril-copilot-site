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

Download the app for your system from the [download page](../install/): Windows, macOS (Apple silicon or Intel) or Linux. The page picks the right one for you and lists the rest.

- **Mac:** open the `.dmg` and drag Sqiril Copilot to Applications.
- **Windows:** run the installer.
- **Linux:** press **Copy** next to your package and paste it in a terminal. It downloads the file and installs it (`sudo apt install` for the `.deb`, `sudo dnf install` for the `.rpm`) or, for the AppImage, makes it executable and runs it. The AppImage is not installed: it runs from the file and has no menu entry.

{: .note }
The installers are not signed with an Apple or Microsoft certificate yet, so the first time you open the app macOS or Windows may warn that it is from an unknown developer. On a Mac, Control-click the app and choose **Open**. On Windows, choose **More info**, then **Run anyway**.

The app opens a short setup. It starts the core, shows the five clicks that add the extension to Chrome, lets you choose your AI, and adds Sqiril's browser tools to the coding agents it finds on your computer (you can turn that off on the same screen).

## Keep it running

The chat in Chrome works while Sqiril Copilot runs.

- Closing the window hides it. Sqiril Copilot keeps running in the tray (the menu bar on a Mac), so reminders and watchers still work.
- Choose **Open Sqiril Copilot** from the tray icon to bring the window back, **Check for updates** to look for a newer version, and **Quit** to stop it.
- **Start at login** is a switch on the last screen of the setup.

## Add the extension

The setup walks you through it:

1. Open `chrome://extensions` and turn on **Developer mode**.
2. Press **Load unpacked** and choose the extension folder. The setup shows it and has a **Show the folder** button. On a Mac or Linux computer it is `~/.sqiril-copilot/extension`.

{: .note }
Chrome 156 ignores the `--load-extension` flag, so this manual step is needed for now.

## Pair

Usually there is nothing to do. With the control panel open in Chrome, the extension pairs by itself as soon as it is loaded, and the guide's *Add the extension to Chrome* step turns green: **Paired**. If it does not, reload the control panel page, or use **Pair by hand instead**: click the Sqiril icon in Chrome, paste the pairing token and press **Pair**. The panel then shows **connected**. The token lives in `~/.sqiril-copilot/token` and only the extension you paired can use the core.

## Your first task

Open the side panel (click the Sqiril icon) and type what you want, for example *"What is this page about?"* or *"Find the cheapest direct flight to Lisbon on the 14th."* You watch every action appear in the chat as it happens. Anything that sends, buys or deletes asks first. More in [Using the Copilot]({% link user/copilot.md %}).
