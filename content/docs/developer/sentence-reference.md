---
title: Sentence reference
parent: Developer guide
nav_order: 6
---

# Sentence reference
{: .no_toc }

Every sentence a markdown test understands. The format is strict on purpose: a line that matches no sentence is an error that names the line and lists these sentences. Nothing is guessed.

1. TOC
{:toc}

## File layout

```markdown
# Title of the test
start: http://localhost:5173/

> A note to readers: lines starting with > are comments.

1. First step
2. Second step
```

| Part | Rule |
|---|---|
| `# Title` | Required. Names the test. |
| `start: <url>` | Optional. The page opened first. May contain `{name}` placeholders. |
| `device: <screen>` | Optional. `phone` (390×844), `tablet` (820×1180) or `desktop` (1366×768), with an optional size (`phone 360x740`), or just a size (`1280x720`, a desktop). Phone and tablet get touch, a mobile user agent and mobile layout. The page is loaded again as that device before step 1, and the tab goes back to normal afterwards. Sizes run from 200 to 3840 pixels. |
| `1. ...`, `2. ...` | One numbered step per line (`-` and `*` bullets also work). At most **60 steps** per test. |
| `> ...` | A comment, ignored. `##` headings and `---` lines are ignored too. |
| `---` front matter | Optional, at the very top. Flows have one with `description:` and `inputs:`. |
| Anything else | An error: `line N: expected a numbered step (...)`. |

A trailing full stop on a step is ignored. Sentences are not case sensitive.

## Targets

Steps that act on an element name it the way a person reads the screen.

```
[the] [role] "Name"  [in "Container"]  [number N]
```

| Part | Meaning |
|---|---|
| `"Name"` | The element's visible name: its text, `aria-label`, label, placeholder, value, title or alt |
| `text "Name"` / `labelled "Name"` | Force matching by visible text, or by a form field's label |
| `` `css` `` | A CSS selector, as a last resort for an element with no name: ``Click `.toggle` `` |
| role | One of `button`, `link`, `checkbox`, `radio`, `tab`, `menuitem`, `textbox`, `combobox`, `slider`, `heading`, `dialog`, `switch`, `option`. Use it when a word appears more than once. |
| `in "Container"` | Only inside a card, row or section whose text contains this |
| `number N` | The Nth match, counting from 1 |

If a name matches **one** element, it is used (a shorter name that is unique still finds it). If it matches **several**, the step fails and lists them: narrow it with a role, `in "..."` or `number N`. Elements that are hidden, disabled or covered are waited for, not clicked.

## Steps

### Start as a new visitor

Clears cookies and storage of the current site and reloads. Begin tests with it so they do not depend on leftovers. This acts on your own Chrome profile, for that site only.

### Go to / Open / Visit

```
Go to https://example.com/pricing
```

Opens an address. It must start with `http://` or `https://`. Placeholders such as `{port}` are filled from the command line.

### Click

```
Click button "Add to cart" in "Ceramic Mug"
Click link "Cart"
Click button "Add to cart" number 2
Click button "Accept" (if shown)
```

A real mouse click (move, press, release). The step waits until the element is shown, enabled and not covered. `(if shown)` skips the step when the element is not on the page within 1.5 seconds.

### Hover over

```
Hover over link "Products"
```

A real pointer move: opens hover menus and tooltips. Accepts a role, `in "..."` and `(if shown)`.

### Type

```
Type "dev@example.com" into "Email"
Type "correct horse" into "Password" and press Enter
Type "mu" into "Search" key by key
```

Finds the field by its label, placeholder or name and fills it. By default the value is set and the `input` and `change` events fire. On a dropdown it picks the option with that text. `key by key` sends real key presses, one per character (for search-as-you-type, input masks and `keydown` handlers). `and press Enter` submits afterwards. `(if shown)` is allowed.

### Press

```
Press Enter
```

Sends a key: `Enter`, `Tab`, `Escape` (or `Esc`), `ArrowDown`, `ArrowUp`, `Backspace` or `Space`.

### Wait for

```
Wait for the text "Report ready"
Wait for the URL to contain "/dashboard"
Wait for button "Download"
```

Waits until the condition holds (up to the step timeout of 5 seconds). Steps already wait for their own targets, so use this for results that appear later without a click.

### Screenshot

```
Screenshot "checkout"
```

Saves a PNG to `~/Pictures/Sqiril Copilot` and notes the path in the report.

### Do flow

```
Do flow "checkout"
Do flow "checkout" with product "Tea Pot" and email "a@b.c"
```

Runs the steps of `.sqiril/flows/checkout.md` here, with each `{input}` of the flow filled in from `with name "value"` (separate several with `and` or a comma). A flow's `start:` becomes a `Go to` step. A missing or unknown input, or a flow that does not exist, is an error that names it. Flows may use other flows, up to 3 deep, but never themselves. See [The project folder]({% link developer/project-folder.md %}).

### When (fake a response)

```markdown
1. When GET /api/user returns 500
2. When POST /api/order returns 201 with {"id": 7}
3. When a request to /api/news returns 200 with "Plain text body"
4. When GET /api/search takes 3 seconds
5. When DELETE /api/item fails
```

Fakes the server's answer for every request whose address contains that text (and that method, unless you say `a request to`), from this step to the end of the test. Use it to test error messages, empty states and loading states without changing the server. The methods are `GET`, `POST`, `PUT`, `PATCH` and `DELETE`.

- `returns <status>` answers with that status. `with {...}` sends JSON (it must be valid JSON), and `with "..."` sends plain text. With neither, the body is empty.
- `fails` makes the request fail as if the network were down.
- `takes N seconds` lets the real request through, N seconds late (at most 30).
- When two rules match a request, the later one wins.
- A faked request still counts in `Expect GET ... returns ...`, and a faked error status does not fail `Expect no failed requests`.

## Checks (Expect)

A check retries until it holds or five seconds pass, because pages update after a click. The exceptions are the console, warning, failed-request and accessibility checks, which judge what has happened so far.

### On the page

| Sentence | Passes when |
|---|---|
| `Expect the text "..."` | the page's visible text contains it (case-insensitive, spaces collapsed) |
| `Expect no text "..."` | it does not |
| `Expect the URL to contain "..."` | the address contains it |
| `Expect the title to contain "..."` | the tab title contains it |
| `Expect "Name" to be visible` | an element with that name is shown (a target: role, `in`, `number` allowed) |
| `Expect "Name" to be hidden` | no such element is shown |
| `Expect "Field" to have the value "..."` | the field's value is exactly this |

### Console and requests

| Sentence | Passes when |
|---|---|
| `Expect no console errors` | the page logged no errors during the test |
| `Expect no console warnings` | no warnings |
| `Expect no failed requests` | no request failed (a status of 0 means it never completed) |
| `Expect POST /api/order returns 200 once` | exactly one matching request, with that status |
| `Expect a request to /api/x` | at least one request whose address contains `/api/x` |
| `Expect a request to /api/x never` | none |
| `Expect GET /api/items returns 200 3 times` | exactly three |

The request form is `[METHOD] <address part> [returns <status>] [once | never | N times]`. The method is `GET`, `POST`, `PUT`, `PATCH`, `DELETE` or `HEAD`. The address is matched as "contains". Without a count, one matching request is enough.

### Looks the same (visual checks)

| Sentence | Passes when |
|---|---|
| `Expect the page to look like "home"` | the visible page matches the saved picture `home` |
| `Expect "Mug shop" to look like "header"` | that part of the page matches the saved picture `header` |
| `Expect button "Buy" to look like "buy" within 2%` | up to 2% of its pixels may differ (the default allows 0.1%) |

The part is found like any target, and plain text (a header, a card title) works too. The picture name needs a letter or digit. The tolerance can be up to 50%.

The first run has no picture to compare with, so it saves one as the baseline and passes. Later runs compare pixel by pixel and fail when too many pixels changed, naming how many.

- **A fixed screen.** A test with visual checks runs at 1280×800 (or on its `device:`), so pictures match whatever the window size. Pictures are compared in CSS pixels.
- **Where the pictures live.** With `sqiril-copilot test`, baselines are files in `__screens__/<test file name>/<name>.png` next to your tests. Commit them. A changed picture is written beside its baseline as `<name>.actual.png` and `<name>.diff.png` (changed pixels in red), and the `--report` page shows them. Run with `--update-screens` to accept the changes: those checks pass and their pictures become the new baselines. Look at the diff in git before you commit. When an agent runs a test through MCP, the baselines are kept in the Sqiril data folder (`~/.sqiril-copilot/screens`).

### Accessibility

| Sentence | Passes when |
|---|---|
| `Expect no accessibility errors` | the page, as it is at that step, has no serious or critical accessibility problems (`problems` works in place of `errors`) |

The check runs [axe-core](https://github.com/dequelabs/axe-core) on the page's main document (not inside frames). It counts serious and critical problems only: buttons and links with no name, form fields with no label, images with no alt text, text with too little contrast, broken ARIA. Put it after the steps that open menus or dialogs, so they are checked too.

### Storage and cookies

| Sentence | Passes when |
|---|---|
| `Expect local storage "key" equals "v"` | the key has exactly that value |
| `Expect local storage "key" is missing` | the key is not set |
| `Expect session storage "key" ...` | the same, for `sessionStorage` |
| `Expect cookie "name" equals "v"` | the cookie has that value |
| `Expect cookie "name" is missing` | there is no such cookie |
| `Expect cookie "name" secure` | the `Secure` flag is set |
| `Expect cookie "name" http only` | the `HttpOnly` flag is set |
| `Expect cookie "name" same site lax` | `SameSite` is `lax` (or `strict`, `none`) |

Cookie options combine in one sentence: `Expect cookie "session" same site lax secure http only`.

## Placeholders

`{name}` in `start:` and in `Go to` addresses is replaced from the command line:

```sh
sqiril-copilot test tests/ port=5173
```

A placeholder with no value is left as written.

## Quotes

Put text in double quotes. To include a quote inside, escape it with a backslash: `Expect the text "He said \"hi\""`.

## Errors you may see while writing

| Message | Cause |
|---|---|
| `The test needs a title: a first line like "# Buy a mug".` | no `# Title` line |
| `The test has no steps` | no numbered lines |
| `line N: I do not understand "...". The sentences I know are: ...` | the line matches no sentence |
| `line N: expected a numbered step ("1. Click ..."), "start: <url>", "device: phone", a "# Title" or a "> note", got "..."` | a stray line |
| `line N: device must be phone, tablet or desktop, ...` | an unknown device or a size outside 200 to 3840 pixels |
| `At most 60 steps; split it into smaller tests.` | too many steps |

## The JSON behind it

The markdown is a view of a JSON spec, and `.json` test files work in `sqiril-copilot test` too. The `test_run` and `test_save` tools take either markdown or a `spec`. `test_show` returns a saved test as markdown, or as JSON with `format=json`. In JSON, `expect` options are validated: an unknown option is rejected rather than silently ignored.
