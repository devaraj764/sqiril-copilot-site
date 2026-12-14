---
title: MCP tools
parent: Developer guide
nav_order: 10
---

# MCP tools
{: .no_toc }

The tools a coding agent gets over MCP when it connects to Sqiril Copilot ([Coding agents]({% link developer/agents.md %})). The MCP server is named `sqiril`.

1. TOC
{:toc}

The core offers the same browser tools to its own Copilot and to outside agents, plus a set of test tools for outside agents. An agent that connects over MCP is in what the code calls development mode: a few tools that touch your personal data are removed. They are listed at the end.

Every call is shown in the Copilot's activity. Anything that buys, sends, posts or deletes still asks you first.

## Navigation and tabs

| Tool | Purpose |
|---|---|
| `navigate` | Go to a URL. Loads in the active tab if it is already on that site, switches to a tab that has the site, or else opens a new tab. `new_tab: true` forces a new tab. |
| `new_tab` | Open a new tab, optionally with a URL, and switch to it |
| `switch_tab` | Switch to a tab by its index |
| `close_tab` | Close a tab by its index |
| `back` | Go back in history |
| `wait` | Wait for the page to update (at most 10 seconds) |

## Reading the page

| Tool | Purpose |
|---|---|
| `snapshot` | Read the page as numbered interactive elements. Call it after every change; the numbers are the ids other tools use |
| `screenshot` | Save a PNG of the page or one part of it (by `id`, `selector`, `text` or `rect`) to `~/Pictures/Sqiril Copilot` and return the path |
| `read_sheet` | Read the cells of the open Google Sheets tab, with addresses |
| `copy_selection` | Copy the current selection in a canvas app and return it as text |
| `read_flow` | Read a flow that the page's site knowledge lists, before doing the task it describes |

## Acting on the page

| Tool | Purpose |
|---|---|
| `click` | Click an element by its snapshot id |
| `type` | Type into a field by id (replaces its content). `submit: true` presses Enter after. On a dropdown it picks the option |
| `select_option` | Choose an option in a dropdown or combobox by its visible text |
| `fill_form` | Fill several fields in one call, and optionally press a submit button |
| `do_steps` | Run up to 15 actions in order in one call (navigate, click, type, press_key, select_option, fill_form, scroll, back, wait). Stops at the first failure or a declined approval, asks for approval on each risky step as usual, and returns one page read at the end |
| `scroll` | Scroll the page, or the panel that contains an element |
| `click_at` | Real mouse click at page coordinates, for canvas apps and cells with no id. Supports double and right click |
| `press_key` | Press real keys or combinations on whatever has focus (`Enter`, `Ctrl+A`, `Down Down Enter`) |
| `type_keys` | Type text with real key presses into whatever has focus. `\n` is Enter and `\t` is Tab |

## Looking inside the page (for debugging)

| Tool | Purpose |
|---|---|
| `console_log` | What the page logged to its console, filterable by level and text |
| `network_log` | The requests the active tab made, with method, status, type and time. Filter by address, method or status |
| `storage` | `localStorage`, `sessionStorage` and cookies with their flags. Values are shown on local development hosts and hidden for secrets elsewhere |

## Tests and flows

These are the tools for writing and running UI tests. They save into the project's `.sqiril` folder when the connection names a project ([Tell the agent which project]({% link developer/agents.md %}#tell-the-agent-which-project)).

| Tool | Purpose |
|---|---|
| `test_draft` | Turn what you just did in the browser into a draft test as markdown. `clear: true` starts a new recording |
| `test_save` | Check and save a test to `.sqiril/tests/<title>.md` |
| `test_run` | Run a test with no AI: markdown, a `spec`, or the `name` of a saved test. Returns PASS or FAIL per step. `strict` fails a healed step. `slow_ms` pauses between steps |
| `test_show` | Show a saved test as markdown (or JSON) |
| `test_list` | List the project's tests and flows |
| `flow_save` | Check and save a flow to `.sqiril/flows/<name>.md`. Needs a one-line description |
| `flow_from_test` | Move steps of a saved test into a new flow, with named values as `{inputs}`, and use it in the test |
| `project_check` | Check `site.json`, `GUIDE.md`, every flow and every test |
| `site_publish` | Build the site file ([Publishing your site file]({% link developer/site-file.md %})). With `folder` it writes `<folder>/.well-known/sqiril.json`. Without it, it only returns the file |

Prefer `sqiril-copilot test --publish=public` to `site_publish` with a folder: it runs every test first and records that they passed.

## Files and uploads

| Tool | Purpose |
|---|---|
| `list_my_files` | List the files you keep in Sqiril (resume, ID, photos) with a note on each |
| `upload_file` | Attach one of those files to a page, by file-field id |

## Asking you

| Tool | Purpose |
|---|---|
| `ask_user` | Ask you a question in the chat and wait for the answer |
| `confirm_with_user` | Ask you to approve a sensitive action. Returns approved or denied |
| `ask_user_to_record` | Ask you to do a task once while your real clicks, keys and scrolls are recorded |
| `replay_recording` | Play back a saved recording with real input |
| `list_recordings` | List your saved recordings |

## Tools not offered to outside agents

An agent that connects over MCP does not get these, and a call to one is refused:

- Memory and the Brain: `remember`, `search_knowledge`, `read_knowledge`.
- Saved items: `save_page`, `save_data`, `save_document`.
- Other tabs: `read_tabs`.
- Schedules and watchers: `schedule_task`, `watch_page`.
- Flow run bookkeeping: `flow_progress`, `flow_report`.
- Connectors: `find_api`, `list_connectors`, `connector_guide`, `connect_service`, `api_request`. `find_api` looks for a better way in before a task is done through a site's pages (see [Connectors](../user/connectors.html#before-it-uses-a-website)); it is not offered to coding agents on the dev server.
- The terminal: `run_command`.

The core's own Copilot can use them. See the [User guide]({% link user/index.md %}).
