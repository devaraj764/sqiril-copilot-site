---
title: Tour of the control panel
parent: User guide
nav_order: 11
description: Every page in the control panel, plus the Activity log and token usage.
---

# Tour of the control panel
{: .no_toc }

1. TOC
{:toc}

The control panel is the Sqiril Copilot app window. You chat in Chrome's side panel; you manage everything else here. The left menu has four groups. The arrow at the top of the menu (or Ctrl B, ⌘ B on a Mac) folds it down to a strip of icons, and it remembers your choice.

## Setup

The first time you open the app, a short setup walks you through adding the extension to Chrome and choosing your AI. See [Getting started]({% link getting-started.md %}#first-run). Run it again from **Settings** › **Run setup again**.

## Workspace

- **Overview**: whether Chrome is connected, cards for the Brain, Site packs, Reminders & watchers, My files and today's usage, and your recent actions. If setup is not finished it shows **Finish setting up**.
- **Reminders & watchers**: tasks that run on a schedule, and pages the Copilot watches for a change. See [Watchers and schedules]({% link user/watchers-and-schedules.md %}).

## Knowledge

- **Brain & memory**: two tabs. **Brain** is what the Copilot remembers. **Memory** is what it may remember, plus Hybrid Brain, tidying up and deleting everything. See [The Brain]({% link user/brain.md %}).
- **Site packs**: what the Copilot knows about each website: its guide, maps, tips, shortcuts and the **Permissions** it holds there. See [Site packs and maps]({% link user/site-packs.md %}).
- **Files**: files the Copilot can attach to upload forms, and files it made. See [My files]({% link user/my-files.md %}).

## Tools

- **Connectors**: connect a service through its API so the Copilot uses it instead of the website. See [Connectors and MCP servers]({% link user/connectors.md %}).
- **Web testing**: a testing kit for web developers, where a coding agent writes and runs UI tests in your Chrome. It is not needed for everyday use. See the [developer guide]({% link developer/index.md %}).
- **Apps**: add-ons such as Word and Excel files. See [Apps]({% link user/apps.md %}).
- **MCP servers**: tools from other MCP servers. See [Other MCP servers]({% link user/connectors.md %}#other-mcp-servers).

## System

- **Models & agents**: what does the thinking: a coding agent, a model API or a model on your computer. From here, **Use Sqiril from your coding agent** lets Claude Code, Codex and others use your Chrome through Sqiril. See [Settings]({% link user/settings.md %}).
- **Health & activity**: two tabs. **Health** has live checks of the app, Chrome, the coding agent, the Brain and more, with a fix for each problem. **Activity** is the log of what the Copilot did in your tabs. See [Activity](#activity) below.
- **Settings**: three tabs. **General** has a few switches for what the Copilot does on web pages. **Usage** shows tokens and cost (see [Usage](#usage) below). **Updates & data** has updates, export and import, and problem reports (see [Backup, updates and problem reports]({% link user/backup-and-share.md %})).

## The chat

The chat is not in this window. Click the Sqiril Copilot icon in Chrome and the side panel opens. Agents, modes and commands are in [Using the Copilot]({% link user/copilot.md %}).

## Activity

Open **Health & activity** and choose the **Activity** tab (or type `/settings health`). It lists what the Copilot did in your tabs, newest day first, and keeps the last 500 actions.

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

Open **Settings** › **Usage**. A table shows Today, Last 7 days and Last 30 days, with columns **Sent**, **Received**, **Cached** and **Cost**. Under it, a line per model for the last 30 days.

The note on the page explains:

- **Cached** is text the AI re-read at a discount.
- Claude Code reports its own cost, and the Copilot shows it. Codex and models without a known price show tokens only.
- You may pay nothing per token if you use a subscription, so a cost is not always a bill.
- Background learning with Claude Code or Codex is not counted.

**Reset totals** clears the numbers after a confirmation. The Overview shows today's usage too.

### Keeping it cheap

Long chats are sent to the agent again with each message. Three commands help: `/compact` turns a long chat into short notes, `/solo <task>` runs a task without the chat history, and `/summarize` starts fresh. Older turns are also shrunk automatically so the newest stay nearly whole. See [Slash commands]({% link user/copilot.md %}#slash-commands).
