---
title: Using the Copilot
parent: User guide
nav_order: 1
description: The chat, the coding agent it runs on, modes and slash commands.
---

# Using the Copilot
{: .no_toc }

1. TOC
{:toc}

The Copilot is a chat in Chrome's side panel that can read the page you are on and act in it the way you would.

## Ask for something

Click the Sqiril icon to open the panel, type, and press Enter.

| Ask | What happens |
|---|---|
| *What is this page about?* | It reads the page and answers. |
| *Open the pricing page of this site and compare the plans.* | It navigates, reads and summarizes. |
| *Fill in this form with my usual details.* | It uses what it remembers about you, and asks about anything it does not know. |
| *Attach my résumé.* | It picks a file from [My files]({% link user/my-files.md %}) and asks before attaching it. |
| *Tell me when this price drops below 2,000.* | It sets a [watcher]({% link user/watchers-and-schedules.md %}) after you approve. |

While it works you can type another message to correct it, or press **Stop**. If it needs a decision only you can make, it asks in the chat. Anything with side effects (a terminal command, attaching a file, buying, sending or deleting) asks first: see [Safety, privacy and approvals]({% link user/safety.md %}).

The extension acts only on **tabs it opened, or tabs you pressed Allow on**. Your other tabs are not visible to it.

## The coding agent

Two different things are called "agent" here. The **coding agent** is the program that does the thinking: Claude Code (the default), Codex, Gemini CLI, Antigravity or OpenCode. A **mode** is a focus inside the chat: General, Research, Work or Teach. You choose both.

### Sqiril holds no AI keys

The Copilot never asks for an API key and never talks to an AI service itself. It runs the coding agent already installed on your computer, using the sign-in you already made there. The agent controls Chrome through a private connection that works only on this computer and only while a task runs. Model, thinking depth and billing are managed by the agent.

What each agent is held back from while it works for the Copilot:

- **Claude Code**: its files, terminal and web tools are switched off.
- **Codex**: its terminal is limited to read-only.
- **Gemini CLI**: only the Sqiril tools are offered to it, so its own shell, file and web tools do not exist for the run.
- **Antigravity**: anything except the browser tools is blocked while a task runs.
- **OpenCode**: its shell, file editing and web fetch are denied.

### Choose an agent and a model

In the side panel, use the box labelled with the agent's name to switch coding agents. Agents not found on your computer are greyed out as "Not installed on this computer". Next to it, a second box picks the model; leave it empty to use the agent's own default. Both are disabled while a task is running. You can also pick them in [Settings]({% link user/settings.md %}).

### Install a coding agent

If the agent you choose is missing, Settings shows "wasn't found on this computer" and an install button. It runs only fixed commands:

- Claude Code: `npm install -g @anthropic-ai/claude-code`
- Codex: `npm install -g @openai/codex`
- Gemini CLI: `npm install -g @google/gemini-cli`. Run `gemini` once in a terminal to sign in, or set `GEMINI_API_KEY`.
- OpenCode: a curl installer script on Linux and macOS; on Windows it opens opencode.ai.
- Antigravity: opens its download page. It provides the `agy` command.

npm (or curl) must already be on your computer, and the install is stopped after five minutes. If it fails you get a plain hint, such as a permissions problem with npm's global folder. After it finishes, run the agent once in a terminal to sign in, then reopen the page.

## Modes

Switch with the mode menu in the chat, or with a slash command. Add a task after the command to run it right away, for example `/research best budget laptops 2026`.

- **General**: everyday browsing and questions. The only mode that can run terminal commands, and each one asks first.
- **Research**: reads several sources, compares them and cites each. Read-only: no terminal, uploads, keyboard form filling, reminders or saving to memory.
- **Work**: email, docs, sheets, tickets and dashboards. Checks names, dates and amounts, and asks before sending, sharing, deleting or changing shared data. No terminal.
- **Teach**: you show it a task once, or it explores, and it saves a guide. No terminal, uploads or reminders. See [Record a flow]({% link user/record-a-flow.md %}).

A mode removes tools; it is not only advice. The Copilot is not even shown the tools a mode does not allow.

## Slash commands

Type `/` in the chat to see the list. Press Tab to complete.

- `/general`, `/research`, `/work`, `/teach`: switch mode.
- `/record <task>`: switch to Teach and show it a task once.
- `/remind <hourly|daily|weekly> <task>`, `/remind list`, `/remind remove <number>`: see [Watchers and schedules]({% link user/watchers-and-schedules.md %}).
- `/files` and `/files add`: see [My files]({% link user/my-files.md %}).
- `/remember <fact>`: save a fact about you.
- `/save`: save the current page to the Brain.
- `/summarize`: summarize the page, without the chat history.
- `/solo <task>`: run a task without sending the chat history.
- `/compact`: shrink a long chat into short notes to save tokens.
- `/explain-sitemap [focus]`: explain how the current site is laid out.
- `/flows` and `/find-flow <task>`: list or find flows for the current site (https sites only).
- `/activity` and `/activity clear`: see or erase the activity log.
- `/help`: list the commands, including flow commands from the site you are on.

### Settings from the chat

These are for you to type. The Copilot itself has no tool to read or change settings, so a web page cannot talk it into switching anything.

- `/status`: the coding agent, model and mode in use, whether Hybrid Brain is on, which connectors are connected, and how many reminders you have.
- `/agent` lists the coding agents and which are installed; `/agent codex` switches to one for your next message.
- `/model` lists the current agent's models; `/model <name>` picks one (part of the name is enough) and `/model default` goes back to the agent's own setting.
- `/settings [page]`: open the control panel on Settings, or on `brain`, `connectors`, `packs`, `files`, `usage`, `activity`, `chats`, `mcp`, `updates`, `setup` or `webtest`.

`/agent` and `/model` wait while a task is running. Everything else (Hybrid Brain, memory, connector keys, site packs, Connect MCP) is changed in the control panel.
