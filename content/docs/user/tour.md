---
title: Tour of the control panel
parent: User guide
nav_order: 9
description: Every page in the control panel, plus the Activity log and token usage.
---

# Tour of the control panel
{: .no_toc }

1. TOC
{:toc}

The control panel is the web window served by the running Copilot core. You chat in Chrome's side panel; you manage everything else here. **Get started** sits at the top of the left menu, above three groups. The arrow at the top of the menu (or Ctrl B, ⌘ B on a Mac) folds it down to a strip of icons, and it remembers your choice.

## Get started

The first-run guide, as five short steps with a progress bar on top. One step is open at a time and each ends with **Back** and **Continue** (or **Skip for now**); you can open any step from the bar. A step turns green when it is done: 1 Sqiril running (with a *Start when I log in* switch), 2 the Chrome extension (it gives you the `chrome://extensions` address to copy and paste into a new tab, with drawings of where to switch on Developer mode and press Load unpacked, folder-picker steps for Windows, macOS and Linux, and a button that shows the extension folder, and it pairs by itself), 3 choosing your coding agent, 4 the Brain, and 5 optional connectors and MCP.

## Workspace

- **Overview**: status badges (Core running, Chrome connected or not paired, which agent it runs on, and a Flow in progress if one is unfinished), cards with counts for the Brain, Site packs, Reminders & watchers, My files and today's usage, and your recent actions. If Chrome is not paired it shows the pairing token and a link to the install guide.
- **Reminders & watchers**: tasks that run on a schedule, and pages the Copilot watches for a change. See [Watchers and schedules]({% link user/watchers-and-schedules.md %}).

## Knowledge

- **Brain**: what the Copilot remembers, in four tabs: People & things, Past tasks, Documents and Websites. Facts and Trigger words are tucked under **More**. See [The Brain]({% link user/brain.md %}).
- **Memory**: what the Copilot may remember, plus Hybrid Brain, tidying up and deleting everything. See [The Brain]({% link user/brain.md %}#memory-settings).
- **Site packs**: what the Copilot knows about each website, including saved flows, shortcuts, recordings and the **Permissions** it holds for that site. See [Site packs]({% link user/site-packs.md %}) and [Record a flow]({% link user/record-a-flow.md %}).
- **Connectors**: connect a service through its API so the Copilot uses it instead of the website. See [Connectors]({% link user/connectors.md %}).
- **Web testing**: a testing kit for web developers, where a coding agent writes and runs UI tests in your Chrome. It is not needed for everyday use. See the [developer guide]({% link developer/index.md %}).
- **My files**: files the Copilot can attach to upload forms. See [My files]({% link user/my-files.md %}).

## System

- **Models & agents**: what does the thinking: a coding agent, a model API or a model on your computer. See [Settings]({% link user/settings.md %}).
- **Health & activity**: two tabs. **Health** has live checks of the core, Chrome, the coding agent, the Brain and more, with a fix for each problem, refreshed every 15 seconds. **Activity** is the log of what the Copilot did in your tabs. See [Activity](#activity) below.
- **Connect MCP**: lets an outside coding agent use your Chrome through the Copilot. You install the Copilot's tools into Claude Code, Codex and others, and there is a manual setup for any other MCP agent. It is off until you turn it on. This is separate from the chat.
- **Updates & data**: check for a new version, export or import the Brain, and send problem reports. See [Backup, updates and problem reports]({% link user/backup-and-share.md %}).
- **Usage**: tokens and an estimated cost. See [Usage](#usage) below.
- **Settings**: a few switches for what the Copilot does on web pages. See [Settings]({% link user/settings.md %}).

## The chat

The chat is not in this window. Click the Sqiril Copilot icon in Chrome and the side panel opens. Agents, modes and commands are in [Using the Copilot]({% link user/copilot.md %}).

{: .note }
Everything here reads from the core on your computer. If the Overview shows "Core offline", start the Copilot again.

## Activity

Open **Health & activity** in the System group and choose the **Activity** tab (or type `/settings health`). It lists what the Copilot did in your tabs, newest day first, and keeps the last 500 actions.

### What is logged

Pages opened, new and closed tabs, clicks, typing, picking an option, filling a form, terminal commands, saved pages, data and documents, things it remembered, reminders and watchers it set, and file uploads. Reading a page is not logged.

Each row shows a short description, the site, and the time. A failed action shows its error and the Failed filter counts them.

In a **private tab** an action is logged by name only, with no page address or text.

### Use the page

- **Day** menu: All days, Today, Yesterday, Last 7 days or Pick a day...
- **Failed**: show only failed actions.
- Page through results and choose how many rows per page.
- **Clear**: erases the log after a confirmation.

In the chat, `/activity` shows the latest 25 actions and `/activity clear` erases the log.

## Usage

Open **Usage** in the System group. A table shows Today, Last 7 days and Last 30 days, with columns **Sent**, **Received**, **Cached** and **Cost**. Under it, a line per model for the last 30 days.

The note on the page explains:

- **Cached** is text the AI re-read at a discount.
- Claude Code reports its own cost, and the Copilot shows it. Codex and models without a known price show tokens only.
- You may pay nothing per token if you use a subscription, so a cost is not always a bill.
- Background learning with Claude Code or Codex is not counted.

**Reset totals** clears the numbers after a confirmation. The Overview shows today's usage too.

### Keeping it cheap

Long chats are sent to the agent again with each message. Three commands help: `/compact` turns a long chat into short notes, `/solo <task>` runs a task without the chat history, and `/summarize` starts fresh. Older turns are also shrunk automatically so the newest stay nearly whole. See [Slash commands]({% link user/copilot.md %}#slash-commands).
