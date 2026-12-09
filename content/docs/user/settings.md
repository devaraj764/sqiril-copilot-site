---
title: Settings
parent: User guide
nav_order: 10
---

# Settings
{: .no_toc }

1. TOC
{:toc}

Open **Settings** in the left menu of the control panel. The page is short on purpose: the Copilot holds no AI keys, so there is no key, billing or model-depth setting here. Those belong to your coding agent.

## Who should run Sqiril Copilot?

Pick one of four agents: **Claude Code**, **Codex**, **Antigravity** or **OpenCode**. Each row shows Installed or Not found. The default is Claude Code.

Press **Save changes** to apply. **Discard** reverts, and **Close without saving** leaves the page. The change applies to your next message.

Under the choice, an "About" box tells you what was found on your computer. If the agent is missing, an Install button appears. See [Using the Copilot]({% link user/copilot.md %}) for installing and for what each agent is allowed to do.

## The model for each agent

The model is not chosen on this page. In the chat's side panel, the box next to the agent name lists the models for the agent you picked, with **Default** at the top (it passes nothing, so the agent's own setting applies). The choice is remembered separately for each agent. Antigravity has no model list.

You can also switch the agent from that panel, in the menu titled "AI model". **Set up agents...** opens Settings.

## On web pages

Three switches. They save the moment you flip them. All three are on by default.

- **Selection bar**: select text on any page to Ask, Explain, Summarize, Translate or Fact-check it in a small card, or send it to the chat. Also in the right-click menu.
- **Use flows websites publish**: when the Copilot works on a site that publishes a guide and flows for Sqiril (at `/.well-known/sqiril.json`), it reads it, at most once a day and without your cookies. Its flows show up under `/flows`, and you choose which to add.
- **Learn from tasks**: after a task, remember what you told it and how websites work, and save flows and shortcuts for next time.

## Memory and the Brain

The Brain page has a **Memory settings** tab:

- **Learn from my chats and tasks**: the same switch as "Learn from tasks". On by default. It reads only your messages and the Copilot's own steps, never page text, and skips passwords and payment details.
- **Save pages Sqiril Copilot reads while researching**: keeps the last few pages read after a task. Search results, sign-in, account, payment and bank pages are skipped. Off by default.
- **Tidy up memory** and **Delete everything**.

See [The Brain]({% link user/brain.md %}).

## Hybrid Brain

Settings and Memory settings both show the Hybrid Brain card. It adds search by meaning, runs on your computer and is off by default. You can choose the model and when it unloads from memory: after 1, 5 (the default), 15, 30 or 60 idle minutes, or Always loaded. See [Hybrid Brain]({% link user/brain.md %}#hybrid-brain).

## Always your call

A note on the page says the Copilot asks for your approval before purchases, sending messages, posting or deleting, and that this cannot be turned off. See [Safety, privacy and approvals]({% link user/safety.md %}).

## Settings the page does not show

The core stores a few more values, such as whether to update automatically. This version of the control panel has no switch for them, so this guide does not describe them.
