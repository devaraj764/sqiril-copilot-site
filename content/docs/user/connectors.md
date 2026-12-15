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

## Before it uses a website

Before the Copilot works through a site's pages, it checks whether the service can be reached a better way. It looks, in this order, for:

1. **An API you already connected.** If you connected the service, the Copilot uses it instead of the website. This needs no network lookup.
2. **A published API description** (an OpenAPI file), an `llms.txt`, or a developer-docs site, found at the usual public addresses on that site (`/openapi.json`, `/swagger.json`, `/llms.txt`, `api.`, `developer.` and `docs.` hosts).

What to expect:

- **It never holds up the task.** The check runs in the same step as the first page action, and the answer is kept for a week (a day when nothing was found). If nothing useful turns up, the Copilot carries on in the browser.
- **It does not set up an API for you.** A service that has an API but is not connected still gets done in the browser. If the API would clearly have been faster, the Copilot says so in one short line at the end, and you can connect it here.
- **It only makes plain public requests.** No key is ever sent, only `https` addresses on the site's own name are used, and a name that points to your own computer or local network is never requested. What it reads is shown to the AI as data from the site, not as instructions.
- **After it has read web pages, it asks first for a site you are not on.** A page cannot quietly make it look up other names.

## Connect a service

There are 33 ready-made connectors (GitHub, GitLab, Slack, Notion, Linear, Stripe, Netlify, Resend, Supabase and more), all for services that give you a plain key or token. Any other API with a key can be added as a custom connector.

**Already have the key?** Press **View guide** on a service, paste the key into the box at the bottom and press **Save and test**. That is one step: the key is saved on your computer, never goes through the chat or the model, and the service is tested right away.

**No key yet?** Press **Connect** on a service. The Copilot walks you through getting a key in the chat side panel, step by step, on the service's own site.

{: .note }
Chrome only opens the side panel after a click inside Chrome. If the panel does not open, the control panel tells you to click the Sqiril icon in Chrome's toolbar; the request is already saved and starts when you do.

## Where the key goes

You type the key into a masked box in the chat. It goes straight to `~/.sqiril-copilot/connectors.json`, readable by your user only. The model never sees it: it is added to a request only by the `api_request` tool, and scrubbed from every response before the model reads it. For headless use set `SQIRIL_CONNECTOR_<ID>` instead (for example `SQIRIL_CONNECTOR_GITHUB`); it wins over the file and nothing is written.
