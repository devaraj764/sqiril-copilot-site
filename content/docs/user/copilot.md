---
title: Using the Copilot
parent: User guide
nav_order: 1
---

# Using the Copilot
{: .no_toc }

1. TOC
{:toc}

The Copilot is a chat in Chrome's side panel that can read the page you are on and act in it the way you would.

## Pick the agent

The Copilot runs on a coding agent already on your computer: **Claude Code** (the default), **Codex**, **Antigravity** or **OpenCode**. Install one, open it once in a terminal and sign in. In the control panel, **Settings** shows each agent, whether it was found, and lets you choose one and, optionally, a model. Leave the model empty to use the agent's own default.

## Ask for something

Click the Sqiril icon to open the panel, type, and press Enter.

| Ask | What happens |
|---|---|
| *What is this page about?* | It reads the page and answers. |
| *Open the pricing page of this site and compare the plans.* | It navigates, reads and summarizes. |
| *Fill in this form with my usual details.* | It uses what it remembers about you, and asks about anything it does not know. |
| *Attach my résumé.* | It picks a file from [My files](#my-files) and asks before attaching it. |

While it works you can type another message to correct it, or press **Stop**. If it needs a decision only you can make, it asks in the chat.

## Which tabs it can see

The extension acts only on **tabs it opened, or tabs you pressed Allow on**. Your other tabs are not visible to it. It cannot drive Chrome's own pages (`chrome://`) or native file dialogs, and Chrome must be open for browser actions.

## It asks before it acts

Anything with side effects asks first: running a terminal command, attaching a file, buying, sending or deleting. The chat shows what it wants to do and offers **Allow once**, or you can decline.

## My files

Keep files such as a résumé or an ID photo in **My files** in the control panel, each with a note saying what it is for. The Copilot sees only the names and notes, never the contents, and attaches one only after you approve.

## Reminders and watchers

Ask it to remind you ("check the order status every morning") or to watch a page ("tell me when this price drops below 2,000"). A reminder never starts on its own: you start it with one click, because the Copilot works in the tab you are looking at.
