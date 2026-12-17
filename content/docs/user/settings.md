---
title: Settings
parent: User guide
nav_order: 12
---

# Settings
{: .no_toc }

1. TOC
{:toc}

Two pages of the control panel hold the settings. **Models & agents** chooses what does the thinking. **Settings** › **General** has a few switches for what the Copilot does on web pages. Memory has its own page: see [The Brain]({% link user/brain.md %}#memory-settings).

## Models & agents: how should it think?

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

## On web pages (Settings › General)

Four switches. They save the moment you flip them.

- **Selection bar** (on): select text on any page to Ask, Explain, Summarize, Translate or Fact-check it in a small card, or send it to the chat. Also in the right-click menu.
- **Use guides websites publish** (on): when the Copilot works on a site that publishes a guide for Sqiril (at `/.well-known/sqiril.json`), it reads it, at most once a day and without your cookies. Its tasks are listed with the ones in your own guide for that site.
- **Check each site's rules for automation limits** (on): see [Sites that limit automation]({% link user/site-rules.md %}).
- **Let the Copilot run short scripts** (off): for a task that repeats over many pages or items, the Copilot may write a short script that clicks and reads in a loop. It runs in a sealed sandbox with no access to your files or network, and every post, send, buy or delete still asks you.

The same page has **Run setup again**, which opens the first-run setup. Nothing is reset.

## Memory and Hybrid Brain

These are on the **Memory** tab of **Brain & memory**: the learning switches, saving researched pages, tidying up, deleting everything, and the Hybrid Brain card with its model and unload time. See [The Brain]({% link user/brain.md %}#memory-settings).

## Always your call

A note on the Settings page says the Copilot asks for your approval before purchases, sending messages, posting or deleting, and that this cannot be turned off. See [Safety, privacy and approvals]({% link user/safety.md %}).
