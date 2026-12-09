---
title: The Brain
parent: User guide
nav_order: 2
---

# The Brain
{: .no_toc }

1. TOC
{:toc}

The Brain is what the Copilot remembers, kept on your computer in `~/.sqiril-copilot/sqiril.db`. It has two layers.

## The memory graph

- **Entities** are things in your world: people, organizations, places, sites, projects, products and topics. You are entity number one.
- **Relations** connect them, each with a readable sentence: *You are allergic to peanuts*, *Ravi is your accountant*. Some have one current value (where you live); a newer one replaces the old and the old stays as history.
- **Keywords** point to an entity without naming it, so "dinner" can lead to *peanuts*.
- **Mentions** say which saved items are about which entities.

You can tell it things directly (*remember that I prefer short bullet points*), pin a fact so it is always kept in mind, and edit or delete anything in the **Brain** page of the control panel. It also learns in the background from finished tasks, and shows what it learned so you can correct it.

## The archive

Earlier tasks, saved pages, documents and data are stored as items you can search. Search matches the words you type (SQLite full-text search). Turn on [Hybrid Brain]({% link user/hybrid-brain.md %}) to match by meaning too.

## When it is used

Memory is **not** looked up for every message. A task like "open YouTube" or "weather in Pune" gets none. It is used when you point at your own past or preferences (*my*, *last time*, *usual*, *remember*, *favorite*…) or name something it has notes on, such as a person or a place. Notes you pinned are always included. The chat shows a short line when memory was used.

If a task needs memory but sounds general, the Copilot can still search the Brain itself with its `search_knowledge` tool.
