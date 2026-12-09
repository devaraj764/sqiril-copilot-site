---
title: Writing and running tests
parent: Developer guide
nav_order: 4
---

# Writing and running tests
{: .no_toc }

How a test file is put together, how a step finds what it acts on, and every option of `sqiril-copilot test`. For the exact sentences, see the [Sentence reference]({% link developer/sentence-reference.md %}).

1. TOC
{:toc}

## A test file

A test is a markdown file with a title, an optional start page and numbered steps:

```markdown
# Buy a mug
start: http://localhost:{port}/

> The cookie banner only shows on a first visit.

1. Start as a new visitor
2. Click button "Accept" (if shown)
3. Click button "Add to cart" in "Ceramic Mug"
4. Click link "Cart"
5. Type "dev@example.com" into "Email"
6. Click button "Place order"
7. Expect the text "Thank you!"
8. Expect POST /api/order returns 200 once
9. Expect no console errors
```

- **The format is strict.** Each step must match one of the [sentences]({% link developer/sentence-reference.md %}). A line that does not is an error that names it (`line 6: I do not understand "..."`) and lists every sentence. Nothing is guessed, so a test runs the same way every time.
- **`{name}` placeholders** are filled from the command line: `port=5173`.
- **Lines starting with `>`** are comments, and `##` headings are ignored. Anything else that is not a numbered step is an error.
- **At most 60 steps**, counted after any `Do flow` lines are filled in. Split bigger tests.

Keep the files in your repo, in `.sqiril/tests/`, and review them in pull requests like code. Steps that several tests share go in a flow (`.sqiril/flows/`), used with `Do flow` ([The project folder]({% link developer/project-folder.md %})).

## Where a test runs

A test runs in your own Chrome, through the paired extension. The test opens its `start` page (or uses the tab the Copilot already controls) and works there. Because it is your real Chrome profile, your sign-ins and extensions are there too.

- Chrome must be open, the core running and the extension paired.
- `Start as a new visitor` clears cookies and storage of the start page's site in that profile. Use it on your dev server, not on a site where you want to stay signed in.
- A test never runs in a private tab.

## How a step finds its target

Name things the way a person reads the screen: `Click button "Place order"`, `Type "..." into "Email"`.

- **Role** (`button`, `link`, `checkbox`, ...) narrows it when the same words appear more than once.
- **`in "Card or row"`** picks the match inside a container with that text.
- **`number 2`** picks the second match.
- **A CSS selector in backticks** (``Click `.toggle` ``) is a last resort, for elements with no name.
- **`(if shown)`** skips the step when the element is not there within 1.5 seconds, for example a cookie banner.

Every step **waits** (up to 5 seconds) until its target is shown, enabled and not covered, so you never need sleeps. If something covers it, the step fails and names the cover. When several elements match, it fails and lists them instead of picking one.

## When the UI changes

If a label is reworded slightly ("Add to cart" became "Add to basket"), the runner can still find the element by its role and name. It reports the step as **healed** and suggests the edit.

`sqiril-copilot test` is **strict** by default: a healed step is a failure, so you update the test on purpose. Pass `--lenient` to let healed steps pass while you see what changed.

## Running tests

`sqiril-copilot test` is the runner. It talks to a core that is already running and starts nothing itself. You need the core running (`sqiril-copilot`), Chrome open and the extension paired.

```sh
sqiril-copilot test                              # every test in the project's .sqiril/tests
sqiril-copilot test tests/                       # every .md and .json file in a folder and its subfolders
sqiril-copilot test tests/checkout.md port=5173  # one file, with a placeholder filled
```

With no path it looks for `.sqiril/tests` in the current folder, then in the folders above it. Tests run in name order, subfolders included. Folders and files whose names start with `_` or `.` (such as `__screens__`) are skipped, so a `_drafts/` folder is a place for tests that should not run yet.

### Run only some tests

```sh
sqiril-copilot test tests/login.md tests/checkout.md   # several files
sqiril-copilot test .sqiril/tests/checkout-*.md        # a shell pattern: every matching file
sqiril-copilot test .sqiril/tests/checkout/            # one subfolder
sqiril-copilot test --grep=cart                        # tests whose file path or "# Title" contains "cart"
sqiril-copilot test --failed                           # only the tests that failed last time
```

`--grep` ignores case and can be combined with paths: `sqiril-copilot test .sqiril/tests/checkout/ --grep=guest`. Group tests into subfolders (`checkout/`, `account/`) to run a whole area at once.

`--failed` reads `.sqiril/.last-run.json`, where every run records each test it ran as passed or failed. Fix something, run `sqiril-copilot test --failed` until it is clean, then run everything once more. A failed run ends with a reminder of the command. Keep `.sqiril/.last-run.json` out of git (add it to `.gitignore`).

| Option | What it does |
|---|---|
| `--grep=text` | Run only tests whose file path or title contains the text |
| `--failed` | Run only the tests that failed the last time they ran |
| `--slow[=ms]` | Pause before each step (default 500 ms) so you can watch |
| `--lenient` | Let healed steps pass |
| `--report=file.html` | Write one HTML page with every test and its steps. A failed test also shows its screenshot, last requests and console messages |
| `--junit=file.xml` | Write JUnit XML for CI systems |
| `--update-screens` | Accept changed pictures of visual checks as the new baselines |
| `--publish[=folder]` | When every test passes, write `<folder>/.well-known/sqiril.json` (default folder `public`). See [Publishing your site file]({% link developer/site-file.md %}) |
| `key=value` | Fill `{key}` placeholders in `start:` and `Go to` addresses |

Exit code: `0` all passed, `1` a test failed (or publishing failed), `2` nothing ran (no `.sqiril/tests` folder, a path that does not exist, a `--grep` that matches no test, core not started or not running, or Chrome not connected). `--failed` with nothing left to re-run prints so and exits `0`.

The runner uses port 17871 unless `SQIRIL_PORT` is set. It switches the agent endpoint on for the run and back off at the end if it was off before.

A failure prints the step, why it failed, a screenshot path, console errors and failed requests. [Failures and best practices]({% link developer/failures.md %}) explains each part. To run in a pipeline, see [Running in CI]({% link developer/ci.md %}). Your agent can run tests too, with `test_run` ([MCP tools]({% link developer/mcp-tools.md %})).

## Limits

- Clicks, hover and `key by key` typing are real input events sent through Chrome.
- A dropdown is set with `Type "Option" into "Country"`: it picks the option with that text.
- File pickers, native dialogs and drag and drop are not driven by test sentences.
- Tests have no loops or conditions. `(if shown)` is the only optional step.
