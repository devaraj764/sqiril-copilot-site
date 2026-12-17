---
title: Getting started
nav_order: 2
description: Download Sqiril Copilot, add the Chrome extension, choose your AI and ask for your first task.
---

# Getting started
{: .no_toc }

1. TOC
{:toc}

Sqiril Copilot has two parts:

- **The Sqiril Copilot app** on your computer. It does the work, keeps your memory and settings, and has the control panel.
- **A Chrome extension.** It adds the chat to Chrome's side panel and lets the Copilot act in your tabs. Because it works in the Chrome you already use, your sign-ins already work.

## What you need

- Windows, macOS (Apple silicon or Intel) or Linux.
- Chrome or Chromium.
- An AI to do the thinking. Either a coding agent already installed and signed in (Claude Code, Codex, Gemini CLI, Antigravity or OpenCode), which uses that app's own sign-in or subscription, or a model API with your own key, or a model on your computer (Ollama or LM Studio).

## Download and install

Open the [Download page](../download/). It picks the right file for your computer and lists the others.

- **Windows:** run the installer.
- **Mac:** open the `.dmg` and drag Sqiril Copilot to Applications.
- **Linux:** copy the command on the Download page and paste it into a terminal, or download the `.deb`, `.rpm` or AppImage yourself.

{: .note }
The installers are not signed with an Apple or Microsoft certificate yet, so the first time you open the app macOS or Windows may warn that it is from an unknown developer. On a Mac, Control-click the app and choose **Open**. On Windows, choose **More info**, then **Run anyway**.

New versions come through the app itself: it checks when it starts and asks before installing. See [Updates]({% link user/backup-and-share.md %}#updates).

## First run

The app opens a short setup:

1. **Add to Chrome.** Five clicks, one at a time, with a picture for each: open Chrome, open the extensions page, turn on **Developer mode**, press **Load unpacked**, and choose the Sqiril folder. The setup shows the folder and has a **Show the folder** button. The extension then connects to the app by itself; there is nothing to pair.
2. **Choose your AI.** Pick a coding agent found on your computer, or a model API. If you use coding agents, the switch **Let my coding agents use Sqiril too** adds Sqiril's browser tools to them (see [Connectors and MCP servers]({% link user/connectors.md %}#let-your-coding-agents-use-sqiril)).
3. **Ready.** Turn on **Start Sqiril Copilot when I log in** if you want the chat ready whenever Chrome is.

Pin the extension so it is one click away: click the puzzle piece in Chrome's toolbar, then the pin next to Sqiril Copilot.

You can run the setup again from **Settings** › **Run setup again**. Nothing is reset.

## Keep it running

The chat in Chrome works while the app runs.

- Closing the window hides it. The app keeps running in the tray (the menu bar on a Mac), so reminders and watchers still work.
- From the tray icon: **Open Sqiril Copilot**, **Check for updates**, and **Quit**.
- **Ctrl+Shift+Space** brings the window back from anywhere.

## Your first task

Click the Sqiril icon in Chrome to open the side panel and type what you want, for example *"Summarize this page"* or *"Find the cheapest direct flight to Lisbon on the 14th."* You see every action in the chat as it happens. Anything that sends, buys or deletes asks you first. More in [Using the Copilot]({% link user/copilot.md %}).
