---
title: Site packs and flows
parent: User guide
nav_order: 4
---

# Site packs and flows
{: .no_toc }

1. TOC
{:toc}

A **site pack** is what Sqiril knows about one website, kept in `~/.sqiril-copilot/site-packs/<host>/`:

| File | What it holds |
|---|---|
| `GUIDE.md` | How the site works: layout and pitfalls. |
| `TIPS.md` | Short tips learned in the background from tasks that succeeded. |
| `flows/` | Step-by-step flows for tasks on the site. |
| `shortcuts.json` | URL templates that open a result directly, learned from addresses it visited. |

You can read, edit or switch off any pack in **Site packs** in the control panel.

## Flows

A flow is a list of steps for a task on a site. The Copilot reports each finished step, and if a run is interrupted the chat offers a **Resume** card, even after you restart. Flows learned from your tasks keep how often they succeeded and failed, and **flow health** flags the ones that have started failing.

## Show me

Ask the Copilot to learn something by watching: it asks you to do it once, records your real clicks, keys and scrolls on the page, and can play them back later.

## Web testing

Coding agents can connect over MCP (**Connect MCP** in the control panel) and write UI tests that run inside Sqiril without an AI, naming targets the way a person would ("the button called Add to cart").
