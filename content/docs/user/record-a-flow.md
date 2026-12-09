---
title: Record a flow
parent: User guide
nav_order: 5
---

# Record a flow
{: .no_toc }

1. TOC
{:toc}

Some tasks are hard to describe: a spreadsheet drawn on a canvas, an odd widget, a way of working that is yours. In those cases the Copilot can ask you to **show it once**. It records what you do and saves it as a flow it can use again.

## Start

Open the site and type `/record <what you will show me>`, for example `/record how I add a row to this sheet`. This switches to the Teach mode. The Copilot may also ask on its own when it cannot work something out.

## While you record

The page edge pulses red. Do the task normally. The chat panel shows the task with **Done** and **Cancel** buttons. Press Done when you finish.

What is recorded: your clicks (with the visible name of what you clicked, and the position), what you type, special keys, and scrolling. Typed text is merged into one step.

What is not recorded: **passwords**. Anything typed into a password field is replaced by a marker. On playback the Copilot stops there and asks you to type it.

Limits: 500 steps, and 10 minutes. If you cancel, run out of time or press Done without doing anything, nothing is saved. Recording is disabled in private tabs.

## What happens next

1. The recording is saved with a short name, and also as a flow in that site's pack when the page allows it.
2. The Copilot checks it by replaying it with real mouse and keyboard input. A named click is found by its name first and falls back to the recorded position.
3. It writes a short guide of numbered steps, the recording name and any traps. The chat can show a card, "Sqiril wants to save what it learned about this site", with a preview you can allow or deny.

Find the result in **Site packs**: flows can be edited, switched off or deleted, and recordings can be deleted. See [Site packs]({% link user/site-packs.md %}).

## Flows it learns by itself

With **Learn from tasks** on, after a task finishes the Copilot may save a flow. It only considers a task that finished, took at least two real page actions, stayed mostly on one site, was not too long (over 40 steps is skipped) and was not already covered by a flow. Private tabs are skipped. Each learned flow must pass checks before it is kept.

## Resuming a flow

While it runs a flow the Copilot saves its progress after each step. If it stops part-way, the chat shows a **Resume** card for that flow. Click it to continue from the next step. A saved run expires after 14 days.

## Flow health

Site packs shows how each flow is doing: healthy, drifting (it works, but the Copilot had to work around steps that no longer match the page), failing, or new. A failure that was not the flow's fault, such as a sign-in wall, a captcha, a site that was down or you stopping the run, does not count against it.

A flow the Copilot learned by itself is patched by it automatically. A flow you wrote or recorded stays as it is: the Copilot proposes a **Suggested fix**, shown as Now and Suggested. **Accept** applies it, and the earlier text is kept so you can press **Undo**. **Dismiss** hides it; the same step is not suggested again for a week.

## Use a flow

Use `/flows` to list the flows for the site in your tab, `/flows run <number>` to run one, or `/find-flow <task>` to find the best fit. See [Using the Copilot]({% link user/copilot.md %}).
