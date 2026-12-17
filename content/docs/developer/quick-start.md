---
title: Quick start
parent: Developer guide
nav_order: 1
---

# Quick start
{: .no_toc }

From nothing to a committed, passing test.

1. TOC
{:toc}

## 1. Install and pair

Sqiril Copilot needs Chrome. Download the app for your system from the [download page](../../download/) and open it: it starts the core and opens the control panel. Then load the Chrome extension and pair it, as in [Getting started]({% link getting-started.md %}). You need to do this once. After that, keep the app running and Chrome open whenever you test.

{: .note }
The `sqiril-copilot` command used in this guide (for example `sqiril-copilot test`) is not installed by the app. For now, run it from a clone of the [repository](https://github.com/devaraj764/SqirilCopilot): run `npm ci` once, then `node packages/cli/bin/sqiril-copilot.js test` (it needs Node 24 or newer). Wherever this guide says `sqiril-copilot`, that is the command.

## 2. Connect your coding agent, once

Open the control panel and go to **Connect MCP**. Press **Install for** your agent (Claude Code, Codex, Antigravity or OpenCode). This turns on the agent connection, registers the MCP server `sqiril` with that agent and installs the `sqiril-browser` skill. Restart the agent if it was running.

For Grok Build or any other MCP client, use **Manual setup** on the same page. Details and every command: [Coding agents]({% link developer/agents.md %}).

## 3. Start your app

In your own project:

```sh
npm run dev        # your app, for example on http://localhost:5173
```

## 4. Ask for a test

In your agent, in your project folder:

> Open http://localhost:5173, go through checkout as a new visitor, and write a test for it. Add checks for the order request and the console, run it, and save it.

The agent browses in a Chrome tab (you can watch), turns what it did into steps with `test_draft`, adds `Expect` lines, runs the test with `test_run` and saves it with `test_save`, which writes it into your repo. Steps worth reusing, such as the checkout itself, it saves as a flow with `flow_save`. The test then uses the flow with `Do flow`.

## 5. Read the test

Tests are saved in `.sqiril/tests/` ([The project folder]({% link developer/project-folder.md %})). Open `.sqiril/tests/checkout.md`. It should look like this:

```markdown
# Checkout
start: http://localhost:5173/

1. Start as a new visitor
2. Click button "Add to cart" in "Ceramic Mug"
3. Click link "Cart"
4. Click button "Place order"
5. Expect the text "Thank you!"
6. Expect POST /api/order returns 200 once
7. Expect no console errors
```

If a step names something differently from what you see on the page, edit it. A line the runner does not understand is an error that names the line.

{: .warning }
`Start as a new visitor` clears cookies and storage of the start page's site in the Chrome you use. On `localhost` that is what you want. Do not use it on a site where you want to stay signed in.

## 6. Run it without the agent

From your project folder, with the core running, Chrome open and the extension paired:

```sh
sqiril-copilot test
```

With no path it runs every test in `.sqiril/tests` (it looks in the current folder and the ones above). Add `--slow` to watch each step. Exit code `0` means all passed, `1` a test failed, `2` Sqiril could not be reached. All options: [Writing and running tests]({% link developer/writing-tests.md %}#running-tests).

## 7. Prove it can fail

A test that cannot fail is worthless. Break the app on purpose (remove the order request, change the button label) and run it again. It should fail and tell you which step.

## 8. Commit

```sh
git add .sqiril
git commit -m "Add the checkout UI test"
```

Next: [Test recipes]({% link developer/recipes.md %}) for common patterns, and [Running in CI]({% link developer/ci.md %}).

## Where the connection lives

The core listens on `127.0.0.1` only. The control panel is on port 17871 and the agent (MCP) endpoint on the next port, 17872, unless you set `SQIRIL_PORT` or `SQIRIL_MCP_PORT`. The endpoint is off until you turn it on in **Connect MCP**, and every call needs the token. The token is kept in `~/.sqiril-copilot/token`. Treat it like a password.
