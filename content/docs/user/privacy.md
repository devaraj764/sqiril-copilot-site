---
title: Privacy and safety
parent: User guide
nav_order: 6
---

# Privacy and safety
{: .no_toc }

1. TOC
{:toc}

## What stays on your computer

Everything Sqiril stores lives in `~/.sqiril-copilot/`: the Brain database, site packs, your files, connector keys and the pairing token. Hybrid Brain's search runs locally; its model is downloaded once and then works offline.

The Copilot sends your task and the page content it needs to the coding agent you chose, the same as using that agent yourself.

## Who can talk to the core

- The core listens on `127.0.0.1` only, with a random pairing token and checks of the page's origin and host, so websites cannot connect to it.
- The extension acts only on tabs it opened or tabs you allowed.
- Sensitive actions (terminal commands, attaching files, buying, sending, deleting) ask you first.
- Connector keys are never shown to the model.

## Known limits

- It cannot drive Chrome's own pages (`chrome://`) or native file dialogs.
- Chrome must be open for browser actions.
- Nothing is code-signed or reviewed by a store yet; the extension is loaded unpacked.
