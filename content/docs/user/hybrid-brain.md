---
title: Hybrid Brain
parent: User guide
nav_order: 3
description: Optional local search by meaning for the Brain's archive.
---

# Hybrid Brain
{: .no_toc }

1. TOC
{:toc}

Hybrid Brain adds search by meaning to the Brain's archive. Without it, searching "cheap places to eat" will not find a note that says "budget restaurants"; with it, it will. It is **optional and off until you install it** from **Settings › Hybrid Brain**.

## How it works

1. When something is saved, a small model on your computer turns its text into a list of numbers; similar meanings give similar numbers.
2. Long pages are cut into passages along their headings and paragraphs, and each passage is embedded with its page title and heading. A page is scored by its best passage, and the result shows the passage that matched.
3. At search time your question is turned into numbers the same way and compared with every stored item. The result is merged with the keyword ranking, with meaning counting for 80% and keywords for 20%.
4. Loosely related results are dropped, so a question the archive cannot answer returns nothing instead of noise.
5. Relation sentences in the memory graph are embedded too, so *who handles my taxes* finds *Ravi is your accountant*.

The vectors are stored in the same SQLite database as everything else. There is no separate vector database.

## Models

| Model | Good for | Download | Memory while working |
|---|---|---|---|
| **BGE small** (default) | English. The best balance. | 34 MB | about 200 MB |
| **BGE base** | English, finer shades of meaning in long text. | 110 MB | about 350 MB |
| **E5 small multilingual** | About 100 languages, so a Spanish note can be found with an English question. | 120 MB | about 620 MB |

## Requirements

- About 130 MB of disk for the search engine plus the model.
- Internet only once, for the download. Searching works offline.
- Node.js 24 or newer with npm, on Windows, macOS or Linux, 64-bit. No graphics card needed.

## Memory setting

The model loads when needed and unloads after 1, 5 (default), 15, 30 or 60 idle minutes, or choose **Always loaded** to keep it ready. Unloading frees memory but makes the first search after a pause take a few seconds.

Existing items are indexed in the background after you turn it on; until then search falls back to keywords.
