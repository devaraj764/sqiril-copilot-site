---
title: The Brain
parent: User guide
nav_order: 2
description: What the Copilot remembers, how it finds it, and the optional Hybrid Brain search by meaning.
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

## The Brain page

The page shows what you most likely want to look at, in four tabs, each with a plain description under its title:

- **People & things**: who and what it has learned about. Open one to see everything linked to it.
- **Past tasks**: a one-line note of what each finished task did.
- **Documents**: reports, lists and files it wrote or you added.
- **Websites**: what it has learned about each site.

The detailed lists, **Facts** (every relation as one sentence) and **Trigger words** (the keywords), are under **More**. Most people never need them. A search box at the top searches everything at once.

Reminders and watchers are on their own page, and the memory switches are on the **Memory** page (see below).

## The archive

Earlier tasks, saved pages, documents and data are stored as items you can search. Search matches the words you type (SQLite full-text search). Turn on [Hybrid Brain](#hybrid-brain) to match by meaning too.

## When it is used

Memory is **not** looked up for every message. A task like "open YouTube" or "weather in Pune" gets none. It is used when you point at your own past or preferences (*my*, *last time*, *usual*, *remember*, *favorite*…) or name something it has notes on, such as a person or a place. Notes you pinned are always included. The chat shows a short line when memory was used.

If a task needs memory but sounds general, the Copilot can still search the Brain itself with its `search_knowledge` tool.

## Memory settings

Open **Memory** in the control panel's Knowledge group.

- **Learn from my chats and tasks**: on by default. It picks up the people, places and preferences you mention, notes how websites work after a task goes well, and summarizes saved pages. It reads only your messages and the Copilot's own steps, never page text, and skips passwords and payment details.
- **Save pages the Copilot reads while researching**: keeps the last few pages read after a task. Search results, sign-in, account, payment and bank pages are skipped. Off by default.
- **Tidy up memory** merges duplicates and tidies the graph. **Delete everything** empties the Brain after a confirmation.
- The **Hybrid Brain** card, described next.

## Hybrid Brain

Hybrid Brain adds search by meaning to the Brain's archive. Without it, searching "cheap places to eat" will not find a note that says "budget restaurants"; with it, it will. It is **optional and off until you install it** from the **Memory** page.

### How it works

1. When something is saved, a small model on your computer turns its text into a list of numbers; similar meanings give similar numbers.
2. Long pages are cut into passages along their headings and paragraphs, and each passage is embedded with its page title and heading. A page is scored by its best passage, and the result shows the passage that matched.
3. At search time your question is turned into numbers the same way and compared with every stored item. The result is merged with the keyword ranking, with meaning counting for 80% and keywords for 20%.
4. Loosely related results are dropped, so a question the archive cannot answer returns nothing instead of noise.
5. Relation sentences in the memory graph are embedded too, so *who handles my taxes* finds *Ravi is your accountant*.

The vectors are stored in the same SQLite database as everything else. There is no separate vector database.

### Models

| Model | Good for | Download | Memory while working |
|---|---|---|---|
| **BGE small** (default) | English. The best balance. | 34 MB | about 200 MB |
| **BGE base** | English, finer shades of meaning in long text. | 110 MB | about 350 MB |
| **E5 small multilingual** | About 100 languages, so a Spanish note can be found with an English question. | 120 MB | about 620 MB |

### Requirements

- About 130 MB of disk for the search engine plus the model.
- Internet only once, for the download. Searching works offline.
- npm on your computer (it comes with Node.js), because the search engine is installed with it. Windows, macOS or Linux, 64-bit. No graphics card needed.

### Memory setting

The model loads when needed and unloads after 1, 5 (default), 15, 30 or 60 idle minutes, or choose **Always loaded** to keep it ready. Unloading frees memory but makes the first search after a pause take a few seconds.

Existing items are indexed in the background after you turn it on; until then search falls back to keywords.
