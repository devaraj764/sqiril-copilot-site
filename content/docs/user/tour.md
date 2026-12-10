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

The control panel is the web window served by the running Copilot core. You chat in Chrome's side panel; you manage everything else here. **Get started** sits at the top of the left menu, above three groups.

## Get started

The first-run guide. Each step turns green when it is done: Sqiril running (with a *Start when I log in* switch), the Chrome extension (with buttons to copy the extensions page address and to show the extension folder; it pairs by itself), choosing your coding agent, the Brain, and optional connectors and MCP.

## Workspace

- **Overview**: status badges (Core running, Chrome connected or not paired, which agent it runs on, and a Flow in progress if one is unfinished), cards with counts for the Brain, Site packs, Reminders & watchers, My files, today's usage, Chats and Activity, and your recent chats and actions. If Chrome is not paired it shows the pairing token and a link to the install guide.
- **Chats**: your saved conversations, laid out like a messaging app. Search them, filter by Today, 7 days, 30 days or a date, read one, copy a message, or delete a chat. To keep chatting, use the side panel in Chrome.
- **Activity**: what the Copilot did in your tabs. See [Activity](#activity) below.

## Knowledge

- **Brain**: what the Copilot remembers. Tabs: Entities, Relations, Keywords, Earlier tasks, Documents, Sites, Reminders & watchers and Memory settings. See [The Brain]({% link user/brain.md %}) and [Watchers and schedules]({% link user/watchers-and-schedules.md %}).
- **Site packs**: what the Copilot knows about each website, including saved flows, shortcuts and recordings. See [Site packs]({% link user/site-packs.md %}) and [Record a flow]({% link user/record-a-flow.md %}).
- **Connectors**: connect a service through its API so the Copilot uses it instead of the website. See [Connectors]({% link user/connectors.md %}).
- **Web testing**: a testing kit for web developers, where a coding agent writes and runs UI tests in your Chrome. It is not needed for everyday use. See the [developer guide]({% link developer/index.md %}).
- **My files**: files the Copilot can attach to upload forms. See [My files]({% link user/my-files.md %}).

## System

- **Health**: live checks of the core, Chrome, the coding agent, the Brain and more, with a fix for each problem. Refreshed every 15 seconds.
- **Connect MCP**: lets an outside coding agent use your Chrome through the Copilot. You install the Copilot's tools into Claude Code, Codex and others, and there is a manual setup for any other MCP agent. It is off until you turn it on. This is separate from the chat.
- **Updates & data**: check for a new version, export or import the Brain, and send problem reports. See [Backup, updates and problem reports]({% link user/backup-and-share.md %}).
- **Usage**: tokens and an estimated cost. See [Usage](#usage) below.
- **Settings**: which agent runs the Copilot and a few switches. See [Settings]({% link user/settings.md %}).

## The chat

The chat is not in this window. Click the Sqiril Copilot icon in Chrome and the side panel opens. Agents, modes and commands are in [Using the Copilot]({% link user/copilot.md %}).

{: .note }
Everything here reads from the core on your computer. If the Overview shows "Core offline", start the Copilot again.

## Activity

Open **Activity** in the Workspace group. It lists what the Copilot did in your tabs, newest day first, and keeps the last 500 actions.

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
