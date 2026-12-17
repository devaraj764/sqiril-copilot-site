---
title: Publishing your site file
parent: Developer guide
nav_order: 11
---

# Publishing your site file
{: .no_toc }

For site owners. Publish how your site works at `/.well-known/sqiril.json`, so every Sqiril Copilot user who works on your site gets your guide and your flows.

1. TOC
{:toc}

Your tests prove that your flows work. Publishing puts those flows on your live site. When someone asks their Copilot to do a task on your site, it reads the file and follows your flow instead of working the page out by itself.

## Publish it

From your project folder, with the core running, Chrome open and the extension paired:

```sh
sqiril-copilot test --publish=public
```

This runs every test in `.sqiril/tests`. **Only when all of them pass**, it writes `public/.well-known/sqiril.json`. Give the folder your site serves as is: `public` for Vite, Next.js and most others, `static` for SvelteKit and Hugo. `--publish` with no folder means `public`. The folder must already exist inside the project.

Then deploy your site as you normally do. Sqiril reads `https://yoursite.com/.well-known/sqiril.json`.

If a test fails, nothing is written and the command exits with `1`. In a pipeline, run it as the test step and deploy in a later step, so the published file always matches a passing run ([Running in CI]({% link developer/ci.md %})).

Your agent can show what would be published with `site_publish` and no folder ([MCP tools]({% link developer/mcp-tools.md %})). That file is not marked as checked by tests.

## What goes in the file

| From | In the file |
|---|---|
| `site.json` | `id`, `name`, `description`, and only the live address patterns (no `localhost`, `*.local`, `*.test` or bare IP addresses) |
| `GUIDE.md` | the guide (at most 8,000 characters) |
| `flows/` | every flow, up to 40, each at most 12,000 characters, with development addresses moved to your live address |
| the tests | for each flow, the `Expect` lines right after a `Do flow` line that the Copilot can read as "done when" lines, with the test's values put back as `{inputs}` |
| the run | the date and how many tests passed |

Tests, test values (such as `a@b.c`) and screenshots are not published. Only these `Expect` forms become "done when" lines: the text, no text, the URL, the title, an element visible or hidden, and a field's value. Checks that only a test can do (requests, console, cookies, storage, looks) stay out.

The file looks like this:

```json
{
  "sqiril": 1,
  "id": "myshop",
  "name": "My shop",
  "description": "Online shop for ceramics",
  "matches": ["https://myshop.com/*"],
  "guide": "How the shop works...",
  "flows": [
    {
      "name": "checkout",
      "description": "Buy one product as a guest",
      "inputs": ["product", "email"],
      "body": "1. Click button \"Add to cart\" in \"{product}\"\n...",
      "checks": ["the page shows \"Thank you, {email}!\""]
    }
  ],
  "checked": "2026-12-06T10:00:00.000Z",
  "tests": { "passed": 12, "total": 12 }
}
```

## What stops publishing

Publishing stops and names the file when:

- `site.json` is missing, is not valid JSON, has no `name`, or has no live address in `matches`. A development-only list such as `["http://localhost:5173/*"]` is not enough. Add your live address, for example `"https://myshop.com/*"`.
- No live pattern names one site (for example only `https://*/*`).
- A flow has no `description:` in its front matter (`flow_save` writes one).
- A flow does not read as test sentences, or needs an input it does not get.
- A flow links to a development address that is not listed in `matches`. Add that address to `matches` so it is moved to your live address.
- A flow or the guide holds something that looks like a password or token (`password: ...`, `api_key=...`). Use an `{input}` instead.
- A flow or the guide is too long.
- There is no guide and no flows.
- The `.sqiril` folder or the target folder does not exist.

## How Sqiril users see it

- The Copilot reads the file only when it works on your site, at most once a day per site, over https, and without the user's cookies. A missing file is also remembered for a day. Development hosts and plain IP addresses never get one.
- Your file counts only for your own site (its host and subdomains). Patterns for other hosts are dropped, and a flow that links to another site is dropped.
- Flows must be the fixed test sentences. It is not code and it cannot run anything else.
- The Copilot adds your flows to its guide for your site as operations, marks them as coming from your site, and shows when your tests last passed. A file whose tests last ran more than 30 days ago is marked as possibly out of date, so publish again when you deploy.
- It never overrides the user. The Copilot still asks before anything is bought, sent, posted or deleted.
- A user can switch this off in **Settings** (**Use guides websites publish**), or for one site on the **Site packs** page. See [Site packs and maps]({% link user/site-packs.md %}) and [Safety and privacy]({% link user/safety.md %}).

## A second file: what you want flows for

A site can also publish `/.well-known/sqiril.md`, a plain list of tasks worth having a flow for and where your docs explain them. The Copilot works out and repairs the steps itself, so it cannot go out of date when your interface changes. Each task is a `## Flow: name` heading with a goal and bullet lines:

```markdown
# My Shop
What the site is, and anything the Copilot should know.

## Flow: track-order
Find where an order is and when it arrives.
- inputs: order_number
- start: https://myshop.com/orders
- docs: https://myshop.com/help/orders
- done: the page shows the order status for {order_number}
- risk: login
- note: Orders older than a year are under "Archive".
```

`risk` may be `login`, `posts`, `sends`, `buys` or `deletes`. A task needs a name of 3 or more letters or digits, a goal of at least 10 characters and a `done:` line. At most 30 tasks are read. This file is written by hand. `sqiril-copilot test` does not produce it.
