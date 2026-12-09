---
title: Tutorial
parent: Developer guide
nav_order: 2
---

# Tutorial: your first tests, step by step
{: .no_toc }

This tutorial uses a tiny page you create yourself (a few lines of HTML), so you can follow every step. It takes about ten minutes. The output shown is what a run looks like; the timings on your machine will differ.

1. TOC
{:toc}

## What you need

- Sqiril Copilot installed, running and paired with Chrome ([Getting started]({% link getting-started.md %})).
- Python 3, only to serve the page (any static server works).

## 1. Serve the example page

Make a folder with one file in it, and serve it:

```sh
mkdir -p tutorial/page && cd tutorial
cat > page/index.html <<'HTML'
<!doctype html><title>Smoke</title><h1>Sqiril smoke page</h1>
<button onclick="document.getElementById('o').textContent='Pressed'">Press me</button><p id="o"></p>
HTML
python3 -m http.server 5199 --directory page
```

Open `http://127.0.0.1:5199/` in Chrome. You see a heading, **Sqiril smoke page**, and a button, **Press me**. Pressing the button writes **Pressed** below it. That is all the page does, which keeps the tests easy to read.

Leave this terminal running.

## 2. Check that Sqiril is ready

In a second terminal, start the core if it is not running:

```sh
sqiril-copilot
```

Keep Chrome open with the extension paired (the control panel shows **connected**). The test runner starts nothing itself. If the core is not running or Chrome is not connected, it stops with exit code `2` and says which.

## 3. Write a test

In the `tutorial` folder create `.sqiril/tests/press.md`:

```markdown
# Press shows a message
start: http://127.0.0.1:5199/

1. Expect the text "Sqiril smoke page"
2. Click button "Press me"
3. Expect the text "Pressed"
4. Expect no console errors
```

Read it as a person would: open the page, check the heading is there, press the button, check the message appeared, check nothing broke in the console. Each numbered line is one step. The file has a title (`#`), a starting address (`start:`) and numbered steps.

## 4. Run it

In the `tutorial` folder:

```sh
sqiril-copilot test
```

```
PASS Press shows a message (281 ms, 4 steps run)
  ✓ 1. expect text "Sqiril smoke page" (51 ms)
  ✓ 2. click button "Press me" (150 ms)
  ✓ 3. expect text "Pressed" (0 ms)
  ✓ 4. expect no_console_errors (1 ms)

all 1 test(s) passed
```

In Chrome you see the page load and the button get pressed. The exit code is `0` (check with `echo $?`).

To watch it more slowly add `--slow`, which pauses 500 ms before each step (`--slow=1500` for 1.5 s).

## 5. Make it fail on purpose

A test that cannot fail tells you nothing. Change the test to check something the page never says:

```markdown
# Press shows a message
start: http://127.0.0.1:5199/

1. Click button "Press me"
2. Expect the text "Thank you!"
3. Expect no console errors
```

Run it again. The output looks like this:

```
FAIL Press shows a message (5461 ms, 2 steps run)
  ✓ 1. click button "Press me" (206 ms)
  ✗ 2. expect text "Thank you!" (5078 ms)
      text: the page does not show "Thank you!"
      the page shows: page text: Sqiril smoke page Press me Pressed
  at http://127.0.0.1:5199/
  screenshot: /home/you/Pictures/Sqiril Copilot/FAIL-Press-shows-a-message-step2-1796450780874.png

1 of 1 test(s) failed
```

Read it from the top:

- `FAIL` and how long it took.
- Step 1 passed; step 2 failed. A check waits up to five seconds for its text to appear before it gives up, because pages often update a moment after a click.
- The reason, then **what the page was showing instead**, so you see at once that it says "Pressed", not "Thank you!".
- The page address, and a **screenshot** of the moment of failure.
- The exit code is `1`.

Put the test back the way it was.

## 6. Names and matching

You name things the way a person reads the screen. Try `Click button "Press"`. It still passes: if a shorter name matches exactly one element, that element is used. If it matched two, the runner would not guess. It would fail and list both, and you would narrow it with `in "..."`, `number 2` or a more exact name. Prefer the full visible name. More in [Writing and running tests]({% link developer/writing-tests.md %}) and the [Sentence reference]({% link developer/sentence-reference.md %}).

## 7. Real typing and hovering

This second page has a hover menu and a text field that logs real key presses. Save it as `page/input.html` (the server from step 1 picks it up):

```html
<!doctype html><title>hv</title>
<style>#m{display:none}#nav:hover+#m,#m:hover{display:block}</style>
<a href="#" id="nav">Menu</a><div id="m"><a href="#x">Secret item</a></div>
<label for="q">Search</label><input id="q"><div id="out"></div><div id="keys"></div>
<script>q.addEventListener('keydown',e=>keys.textContent+=e.key+',');q.addEventListener('input',()=>out.textContent='Results for '+q.value)</script>
```

Create `.sqiril/tests/input.md`:

```markdown
# Real input
start: http://127.0.0.1:5199/input.html

1. Hover over link "Menu"
2. Expect "Secret item" to be visible
3. Type "ab" into "Search" key by key
4. Expect the text "a,b,"
5. Expect the text "Results for ab"
```

`Hover over` moves a real pointer, which opens menus that only open on hover. `key by key` sends real key presses, so `keydown` handlers run (the page logs `a,b,`). Without `key by key`, `Type` sets the value and fires the `input` event, which is quicker and enough for most forms.

## 8. Run all, some or one

```sh
sqiril-copilot test .sqiril/tests/            # every .md and .json file in the folder, in name order
sqiril-copilot test .sqiril/tests/press.md    # one file
sqiril-copilot test --grep=press              # only tests whose file name or title contains "press"
sqiril-copilot test --failed                  # only the tests that failed last time
```

More ways to pick tests are in [Run only some tests]({% link developer/writing-tests.md %}#run-only-some-tests).

The runner prints a summary line (`all 2 test(s) passed`). If Chrome is not connected, it prints `Chrome is not connected to Sqiril Copilot. Open Chrome with the extension installed and paired.` and exits with `2`. That code means "the tool did not run", which CI can tell apart from `1`, "a test failed".

## 9. Let your agent write the next one

You wrote those by hand. Normally your coding agent writes them. Connect it ([Coding agents]({% link developer/agents.md %})) and say:

> Open http://127.0.0.1:5199/, press the button, and write a test for it. Add a check that nothing was logged to the console, then run it and save it.

The agent explores in a Chrome tab, drafts the steps, adds checks, runs the test and saves the file. You review the markdown like any other code. See [Coding agents]({% link developer/agents.md %}#prompts-that-work) for prompts that work well.

## Where next

- [Sentence reference]({% link developer/sentence-reference.md %}): every sentence you can use.
- [Test recipes]({% link developer/recipes.md %}): forms, login, requests, cookies.
- [Failures and best practices]({% link developer/failures.md %}): what each message means.
- [Running in CI]({% link developer/ci.md %}).
