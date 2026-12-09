---
title: Troubleshooting
parent: User guide
nav_order: 7
---

# Troubleshooting
{: .no_toc }

1. TOC
{:toc}

## The panel says it is not connected

Check that the core is running (`sqiril-copilot`), then pair again: click the Sqiril icon in Chrome and paste the token from the control panel.

## The Connect button seems to do nothing

Chrome opens the side panel only after a click in Chrome. Click the Sqiril icon in Chrome's toolbar; it shows a small "1" when a request is waiting.

## The extension will not load from the command line

Chrome 156 ignores `--load-extension`. Use `chrome://extensions` › Developer mode › **Load unpacked**.

## It ignores a tab

It only acts on tabs it opened or tabs you pressed **Allow** on.

## It cannot find an agent

Install Claude Code, Codex, Antigravity or OpenCode, open it once in a terminal and sign in, then press **Check again** in **Settings**.

## Search does not find a note by meaning

Hybrid Brain is optional. Install it in **Settings › Hybrid Brain**. After turning it on, items are indexed in the background; the card shows **Indexing…** until it finishes.

## Hybrid Brain's first search is slow

The model unloads after idle time. Choose a longer time or **Always loaded** in the memory setting.
