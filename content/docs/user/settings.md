---
title: Settings
parent: User guide
nav_order: 10
---

# Settings
{: .no_toc }

1. TOC
{:toc}

Open **Settings** in the left menu of the control panel. It has two tabs: **AI** (what does the thinking) and **General** (what it does on web pages, what it learns, and its memory).

## AI: how should it think?

Choose one of three ways to connect:

- **A coding agent.** Claude Code, Codex, Gemini CLI, Antigravity or OpenCode, already on this computer. It uses that agent's own sign-in and plan, so there is no API key. Each row shows Installed or Not found. The default is Claude Code.
- **A model API.** OpenAI, OpenRouter, Groq, DeepSeek, Mistral or Google Gemini, with your own key. You choose any model the service offers.
- **A model on this computer.** Ollama or LM Studio. Nothing leaves your machine and there is nothing to pay.

### Model API and local models

Choose **A model API** or **A model on this computer** to run Sqiril Copilot on a model you reach through an API instead of a coding agent. It works with anything that speaks the OpenAI chat format: OpenAI, OpenRouter, Groq, DeepSeek, Mistral, Google Gemini, or a model on your own computer with Ollama or LM Studio.

1. Pick the service, or type its address. It must start with `https://`. Plain `http://` is accepted only for this computer, such as `http://localhost:11434/v1`.
2. Paste the API key. It is kept on this computer, only ever sent to the address you set, and never shown again. Local models need no key.
3. Type the model name, or press **Find models** to list what the service offers.

Things to know:

- The model must support **tool calling**. Small local models often click the wrong thing; larger ones do better.
- Sqiril runs the loop itself and has no shell, file or web tools of its own for this agent. The approval prompts, secret-field checks and prompt-injection guards run in Sqiril, so they apply to any model.
- You pay the service by the token. Page reads are large, so long tasks cost more than a simple chat. Older page reads are trimmed from the conversation to keep this down.
- A run stops after 40 steps, and a single model reply times out after 3 minutes.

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
