---
title: Connectors
parent: User guide
nav_order: 3
---

# Connectors
{: .no_toc }

1. TOC
{:toc}

A connector lets the Copilot use a service through its API instead of clicking through its website, which is faster and steadier for things like creating an issue or reading a list.

## Connect a service

Open **Connectors** in the control panel and press **Connect** on a service. The Copilot walks you through getting a key in the chat side panel, step by step, on the service's own site.

{: .note }
Chrome only opens the side panel after a click inside Chrome. If the panel does not open, the control panel tells you to click the Sqiril icon in Chrome's toolbar; the request is already saved and starts when you do.

## Where the key goes

You type the key into a masked box in the chat. It goes straight to `~/.sqiril-copilot/connectors.json`, readable by your user only. The model never sees it: it is added to a request only by the `api_request` tool, and scrubbed from every response before the model reads it. For headless use set `SQIRIL_CONNECTOR_<ID>` instead (for example `SQIRIL_CONNECTOR_GITHUB`); it wins over the file and nothing is written.
