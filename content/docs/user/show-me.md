---
title: Show it a task once
parent: User guide
nav_order: 6
description: When a task is hard to explain, do it once while the Copilot watches.
---

# Show it a task once
{: .no_toc }

1. TOC
{:toc}

Some tasks are hard to describe: a spreadsheet drawn on a canvas, an odd widget, a way of working that is yours. Then you can **show the Copilot once**. It records what you do and can play it back later.

## Start

Open the site and type `/record <what you will show it>`, for example `/record how I add a row to this sheet`. This switches the chat to the **Teach** mode. The Copilot may also ask you to show it on its own when it cannot work something out.

## While you record

A red glow goes around the page. Do the task as you normally would. The chat shows the task with **Done** and **Cancel**. Press **Done** when you finish.

- **Recorded:** your clicks (with the name of what you clicked, and where), what you type, special keys and scrolling.
- **Never recorded:** passwords. Anything typed into a password field is replaced by a marker. When the recording is played back, the Copilot stops there and asks you to type it.
- **Limits:** 500 steps and 10 minutes. If you cancel, run out of time or press Done without doing anything, nothing is saved. Recording is off in private tabs.

## What happens next

1. The recording is saved under a short name.
2. The Copilot checks it by playing it back with real mouse and keyboard input. A click is found by the name of what you clicked first, and by its position if the name is not there.
3. It saves a short guide to the Brain: the site, the task, the recording name, the steps in plain words, and anything to watch out for.

Later, ask the Copilot to do the task again, or to list your recordings. Recordings are kept in the `recordings` folder of your data folder (see [Backup, updates and problem reports]({% link user/backup-and-share.md %})).

Tasks the Copilot does by itself are also turned into **maps** automatically, with no recording needed. See [Site packs and maps]({% link user/site-packs.md %}#maps).
