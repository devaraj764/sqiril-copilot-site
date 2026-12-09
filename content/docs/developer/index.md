---
title: Developer guide
nav_order: 4
has_children: true
---

# Developer guide
{: .no_toc }

For web developers who want to test their own frontend with Sqiril Copilot.

1. TOC
{:toc}

A coding agent you already use (Claude Code, Codex, Antigravity, OpenCode, Grok Build or any MCP client) drives your Chrome once to explore your app and write a test. From then on the test is a plain markdown file in your repo. It runs with no AI: `sqiril-copilot test` replays it in your Chrome, with the same steps every time.

{: .note }
This guide is about testing a web app. To use the Copilot as an assistant in your own browsing, see the [User guide]({% link user/index.md %}).

## How it works

1. **Install and start Sqiril Copilot** and pair the Chrome extension, as in [Getting started]({% link getting-started.md %}). Chrome must be open and the extension paired whenever a test runs.
2. **Run your app**, for example `npm run dev` on `http://localhost:5173`.
3. **Connect your agent.** The control panel's **Connect MCP** page gives the commands. See [Coding agents]({% link developer/agents.md %}).
4. **Ask the agent to test a behaviour.** It explores in a Chrome tab, adds checks, runs the test and saves it in your repo's `.sqiril` folder, with the steps it reuses as flows.
5. **Run it any time** with `sqiril-copilot test`, on your machine or on a runner you control. See [Running in CI]({% link developer/ci.md %}).
6. **Publish it for Sqiril users** (optional). `sqiril-copilot test --publish=public` writes your flows to `/.well-known/sqiril.json` when every test passes. See [Publishing your site file]({% link developer/site-file.md %}).

The [Quick start]({% link developer/quick-start.md %}) walks through it.

## What it checks that a screenshot cannot

| Check | Catches |
|---|---|
| `Expect POST /api/order returns 200 once` | a request sent twice (double submit), or the wrong status |
| `Expect no console errors` | an error the UI never shows |
| `Expect no failed requests` | a 500 hidden behind a friendly message |
| `Expect cookie "session" secure http only same site lax` | a cookie missing `Secure`, `HttpOnly` or `SameSite` |
| `Expect local storage "cart" is missing` | state left behind after logout |

## Pages

| Start here | |
|---|---|
| [Quick start]({% link developer/quick-start.md %}) | From nothing to a committed, passing test |
| [Tutorial]({% link developer/tutorial.md %}) | Small steps on an example page |
| [Coding agents]({% link developer/agents.md %}) | Connecting your agent, the `sqiril-browser` skill, prompts that work |

| Reference | |
|---|---|
| [Writing and running tests]({% link developer/writing-tests.md %}) | The file format, how steps find elements, every option of `sqiril-copilot test` |
| [The project folder]({% link developer/project-folder.md %}) | `.sqiril`: site.json, GUIDE.md, flows and tests |
| [Sentence reference]({% link developer/sentence-reference.md %}) | Every sentence a test understands |
| [Test recipes]({% link developer/recipes.md %}) | Forms, login, requests, cookies, hover menus |
| [Failures and best practices]({% link developer/failures.md %}) | What a failed run tells you, and tests that stay reliable |
| [Running in CI]({% link developer/ci.md %}) | Exit codes, reports, and what a runner needs |
| [MCP tools]({% link developer/mcp-tools.md %}) | The tools your agent gets |
| [Publishing your site file]({% link developer/site-file.md %}) | `/.well-known/sqiril.json` for site owners |
