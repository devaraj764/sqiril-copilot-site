---
title: The project folder (.sqiril)
parent: Developer guide
nav_order: 5
---

# The project folder (.sqiril)
{: .no_toc }

One folder in your repository holds what Sqiril knows about your app and its UI tests. The Copilot uses the same flows on the real site, and your tests run them, so the two never drift apart.

1. TOC
{:toc}

## What is in it

```
my-app/
  .sqiril/
    site.json      which addresses this is for
    GUIDE.md       how the app works, in a few lines
    flows/         how to do one task (sign in, check out, ...)
      checkout.md
    tests/         tests: flows plus checks (subfolders are fine: tests/checkout/, tests/account/)
      guest-checkout.md
      __screens__/ baselines of visual checks (made by the runner)
    .last-run.json which tests passed or failed last time, for --failed (made by the runner)
```

Commit the whole folder, except `.last-run.json`: add `.sqiril/.last-run.json` to your `.gitignore`. Your coding agent writes most of it while it tests, and you review it like code.

### site.json

```json
{
  "id": "myshop",
  "name": "My shop",
  "matches": ["http://localhost:5173/*", "https://myshop.com/*"],
  "description": "Online shop for ceramics"
}
```

`matches` lists the addresses the knowledge is for: your dev server and the real site. Patterns may use `*` (`https://*.myshop.com/*`). Each must start with `http://` or `https://`. `name`, `id` (letters, digits, dots, dashes) and at least one pattern are required.

### GUIDE.md

A few lines on how the app works: the main pages, the words it uses for things, anything surprising. The Copilot and your agent read it on pages that match.

### Flows

A flow is one task a user does, written in the same sentences as a test, with `{inputs}` for what changes from run to run, and no `Expect` lines:

```markdown
---
description: Buy one product as a guest
inputs: product, email
source: project
---
start: http://localhost:5173/

1. Click button "Add to cart" in "{product}"
2. Click link "Cart"
3. Type "{email}" into "Email"
4. Click button "Place order"
```

The agent saves one with `flow_save`, which checks every line and writes the front matter. The description tells the Copilot when the flow fits, and a flow needs one. If you write one by hand, ask your agent to run `project_check`.

### Tests

A test uses flows with `Do flow`, then checks the result. The checks right after a `Do flow` line also tell the Copilot when that task is done, so check what a person would see there:

```markdown
# Guest checkout
start: http://localhost:5173/

1. Start as a new visitor
2. Do flow "checkout" with product "Tea Pot" and email "a@b.c"
3. Expect the text "Thank you, a@b.c!"
4. Expect POST /api/order returns 200 once
5. Expect no console errors
```

`Do flow` puts the flow's steps in its place, with each `{input}` filled in. A missing or unknown input is an error that names it. Flows may use other flows (up to 3 deep). When the checkout changes, fix `flows/checkout.md` and every test that uses it follows.

### Tests you already have

Only flows become site knowledge. A test that spells out every click does not. To turn one into a flow, ask your agent to use `flow_from_test`. It moves the steps into `flows/<name>.md`, the values you name (`product: "Tea Pot"`) become `{inputs}`, and the test gets a `Do flow` line in their place. Both files are checked before anything is written. `project_check` warns about tests with 5 or more steps and no flow.

## What `project_check` looks at

`project_check` checks the whole folder and reports errors and warnings, each naming its file:

- `site.json` missing (warning), not valid JSON or missing `name`, `id` or `matches` (errors).
- `GUIDE.md` missing (warning).
- A flow with no `description:` (warning), with `Expect` lines (warning), or that does not read (error).
- A test that does not read (error), has no `Expect` line (warning), or has 5 or more steps and no `Do flow` (warning).

## How Sqiril finds it

- **Your coding agent:** the agent tells Sqiril which project it works in with an `X-Sqiril-Project` header on its MCP connection, set to the url-encoded absolute path of the project folder. Sqiril then uses that folder's `.sqiril`. `test_save` and `flow_save` write there. `test_run`, `test_list` and `test_show` read from there. Without the header there is no project: `flow_save`, `flow_from_test` and `project_check` refuse to run, and `test_save` only works with a `host` (a site name), which keeps the test inside Sqiril instead of in your repo. The **Web testing** page of the control panel shows the ready-made command with the header for Claude Code on each project's card. See [Coding agents]({% link developer/agents.md %}#tell-the-agent-which-project).
- **The test runner:** `sqiril-copilot test` with no path runs `.sqiril/tests` of the project you are in (the nearest one upwards), and sends the flows along. It sets the header itself.
- **You, by hand:** on the **Web testing** page press **Add a project**, and give the folder.

Sqiril reads and writes the `.sqiril` folder. The one other file it writes is the published site file, only when you ask ([Publishing your site file]({% link developer/site-file.md %})).

## The Copilot on your real site

Because `site.json` also lists your production address, the flows are ready for the Copilot:

- **You, in your own Sqiril:** open **Site packs** in the control panel and press **Add a pack from a project...**, then give the project folder. Its guide and flows are added to what Sqiril knows about the site, and it picks up later changes to the folder on its own. Ask the Copilot to "buy a tea pot" on the site and it follows `checkout`. See [Site packs and flows]({% link user/site-packs.md %}).
- **Your users:** publish the file on your site ([Publishing your site file]({% link developer/site-file.md %})) and their Copilot can read it.

## Tools for the agent

| Tool | What it does |
|---|---|
| `flow_save` | Check and save a flow to `.sqiril/flows/<name>.md` |
| `test_save` | Check and save a test to `.sqiril/tests/<title>.md` |
| `test_run` | Run a test by name, or test markdown, with its flows |
| `test_list`, `test_show` | List the tests and flows, show one |
| `flow_from_test` | Move steps of a saved test into a new flow, and use it in the test |
| `project_check` | Check the whole folder |
| `site_publish` | Show (or write to a folder) the file published for Sqiril users |

The full list is in [MCP tools]({% link developer/mcp-tools.md %}).
