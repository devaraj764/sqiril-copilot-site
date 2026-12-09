---
title: Failures and best practices
parent: Developer guide
nav_order: 8
description: What a failed run tells you, and how to write tests that stay reliable.
---

# Failures and best practices
{: .no_toc }

1. TOC
{:toc}

A failed test should tell you what happened without reproducing it by hand.

## Reading a report

```
FAIL Checkout (5240 ms, 4 steps run)
  possible cause: the page logged an error: TypeError: items is undefined
  ✓ 1. start as a new visitor (clear cookies and storage, reload) (210 ms)
  ✓ 2. click button "Add to cart" in "Ceramic Mug" (180 ms)
  ✓ 3. click link "Cart" (95 ms)
  ✗ 4. click button "Place order" (5000 ms)
      covered by dialog "Cookie notice"
  at http://localhost:5173/cart
  screenshot: /home/you/Pictures/Sqiril Copilot/FAIL-Checkout-step4-1796450780874.png
  console errors (1): TypeError: items is undefined
```

| Part | Meaning |
|---|---|
| `PASS` / `FAIL`, timing | The result and how long it took. A `healed` count appears if steps needed healing. |
| `✓` / `✗` / `–` | Passed, failed, or skipped because an optional target was not on the page. |
| `possible cause` | The first failed request or console error seen while the test ran, which is often the real reason. |
| `note:` | Something that happened but did not fail the step. |
| `healed:` | The label changed slightly and the runner still found the element by role and name. It suggests the edit. In strict mode (the default) this is a failure. |
| `the page shows:` | When a target was not found at all: the text of any open dialog plus the start of the page text. |
| `on the page:` | The elements it did find, when none matched or several did. |
| `at` | The page address when it failed. |
| `screenshot` | A picture at the moment of failure, saved in `~/Pictures/Sqiril Copilot`. |
| `console errors`, `failed requests` | What the page logged and which requests failed during the run. |

With `--report=report.html` the same information goes into one HTML page: every test and its steps, and for a failure the screenshot, the last requests (faked ones marked) and the console messages.

## Common failures

| Message | What it means | What to do |
|---|---|---|
| `covered by dialog "..."` (or a banner, toast) | Something sits on top of the target and did not go away within the step timeout (5 s). | Close it in the test (`Click button "Accept" (if shown)`), or fix the page so it does not block. |
| `ambiguous: ...` | The name matches several elements and the runner will not guess. The report lists the candidates. | Add `in "Card or row"`, use a more exact name, or `number N`. |
| nothing matches | Nothing on the page has that name. | Compare with `the page shows:`. Fix the wording, or `Wait for` the content first. |
| `healed` | A label was reworded. | If the new wording is intended, edit the test. If not, you found a regression. |
| a request check does not match | The request count, method or status differed. | Ask your agent for the `network_log` (below) to see what was actually sent. |
| `line N: I do not understand "..."` | The markdown does not match a known sentence. | The message lists every sentence. Fix the line. |

## Debugging with your agent

Because the agent is connected to Sqiril Copilot, you can ask it to look at the page the failing test left behind:

> The checkout test failed on step 4. Show me the console and the network log, and the page's cookies.

It uses these tools:

- `console_log`: what the page logged, filterable by level or text, current page load or all.
- `network_log`: the requests made, with method, status and timing. Secrets in query strings are hidden.
- `storage`: `localStorage`, `sessionStorage` and cookies (names and flags `secure`, `httpOnly`, `sameSite`). Values are shown on local development hosts (`localhost`, `127.0.0.1`, `*.local`, `*.test`) and hidden for cookies and secret-looking keys on other sites.

Then ask it to fix the test or your code, and run it again.

## It passes on one machine and fails on another

Usual causes: the app was not up yet when the test started (wait for your server's port before running), a different window size or fonts move something under a cover, or the test data differs. Run with `--slow` where it fails and read the screenshot. See also [Running in CI]({% link developer/ci.md %}).

## Best practices

### Shape of a test

- **One behaviour per test.** Name the file for it (`checkout-validation.md`). When it fails, the name says what broke.
- **Start with `Start as a new visitor`.** A test that depends on leftovers from another test will fail in a different order.
- **Put an `Expect` after every action that changes the page.** A click that "worked" proves nothing. The text, request or state it caused does.
- **End with `Expect no console errors`.** It costs nothing and catches bugs no one sees.
- **Check the request as well as the screen.** `Expect POST /api/order returns 200 once` finds double submits and hidden failures that a success message covers up.

### Naming things

- **Use the words on the screen**: `Click button "Place order"`, not a CSS path. A person reading the test sees what a user sees.
- **Add a role** (`button`, `link`, ...) when a word appears more than once.
- **Narrow with `in "Card or row"`** or `number N` before reaching for a CSS selector. A selector (``Click `.toggle` ``) is a last resort for elements with no name.
- **Give inputs real labels** in your app. `Type "..." into "Email"` finds a field by its label, placeholder or name. A field with none cannot be found by a person either, and `Expect no accessibility errors` will say so.

### Reliability

- **Do not add sleeps.** Steps already wait for the target to be shown, enabled and not covered. Use `Wait for the text` for results that appear later.
- **Use `(if shown)` only for what is truly optional**, such as a cookie banner. Overusing it hides real failures.
- **Run strict.** `sqiril-copilot test` is strict by default: a reworded label fails instead of passing as healed, so you update the test on purpose. Use `--lenient` only to see what changed.
- **Make your test data predictable.** Seed your dev server so the same input gives the same output.
- **Prove a test can fail.** Break the app once and watch it go red.

### Your Chrome is the test browser

- Tests run in your real Chrome profile. Use a test account and test data, never real credentials, and keep tests on your own dev or staging address.
- `Start as a new visitor` clears the cookies and storage of that site in your profile. That is fine for `localhost`. Do not point it at a site you use every day.

### Organising

- Keep tests in your repo (`.sqiril/tests/*.md`) next to the code they cover, and review them in pull requests.
- Use `{port}`-style placeholders for anything that differs by environment.
- Put a task several tests do (sign in, check out) in a **flow** (`.sqiril/flows/`) and use it with `Do flow`. Keep the checks in the tests. The same flow is what the Copilot follows on your real site, so keep it free of `Expect` lines.

### What not to use it for

- File pickers, native dialogs and drag and drop are not driven by test sentences.
- Third-party sites you do not control change without warning. Test your own app.
- Visual checks (`to look like`) compare pixels. Use them for a few stable parts, such as a header, not whole pages full of changing content.
