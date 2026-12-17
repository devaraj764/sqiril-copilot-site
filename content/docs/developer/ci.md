---
title: Running in CI
parent: Developer guide
nav_order: 9
---

# Running in CI
{: .no_toc }

1. TOC
{:toc}

Tests replay with no AI, but they run in a real Chrome that has the Sqiril extension paired to a running core. That shapes what a CI job needs.

{: .warning }
Sqiril Copilot has no headless mode and no ready-made CI action. Loading the extension and pairing it are manual steps today. The setup below is what the runner requires; it has not been packaged for hosted CI runners. The simplest place to run tests on a schedule is a machine where Chrome, the extension and the core are already set up (a self-hosted runner or a desktop that stays logged in).

## What a job needs

1. The `sqiril-copilot` command (the app does not install it: run it from a clone of the repository, as in the [Quick start]({% link developer/quick-start.md %}), with Node 24 or newer).
2. Chrome with a display (a real one or a virtual one), with the extension loaded and paired.
3. The core running (`sqiril-copilot --no-open`).
4. Your app running, and reachable at the address in `start:`.
5. `sqiril-copilot test` run from the project folder.

The job fails when the exit code is not `0`.

| Exit code | Meaning |
|---|---|
| `0` | all tests passed |
| `1` | a test failed (or `--publish` could not write the file) |
| `2` | the runner could not reach Sqiril: no `.sqiril/tests` folder, the core is not running, or Chrome is not connected |

## Starting the core

```sh
sqiril-copilot --no-open &      # start the core and do not open a browser
```

`--no-open` skips opening the control panel. `--port <n>` (or `SQIRIL_PORT`) changes the port from 17871. The test command reads `SQIRIL_PORT` too, so set it for both if you change it.

## Running the tests

```sh
sqiril-copilot test --report=report.html --junit=results.xml
```

- `--report=file.html` is one self-contained page with every test and its steps. A failed test also shows its screenshot, the page's last requests (faked ones marked) and its console messages.
- `--junit=file.xml` is JUnit XML, which GitHub (through a test-report action), GitLab (`artifacts: reports: junit:`) and Jenkins show as test results.
- `--update-screens` accepts changed pictures of visual checks as the new baselines. Do this on your machine and commit the pictures, not in CI.

## A job on a machine that is already set up

On a self-hosted runner where Chrome is open with the extension paired, a job can be as small as this:

```yaml
name: ui-tests
on: [push, pull_request]
jobs:
  ui:
    runs-on: self-hosted
    steps:
      - uses: actions/checkout@v4
      - run: npm ci
      - name: Start the app
        run: |
          npm run dev -- --port 5173 &
          npx wait-on http://localhost:5173
      - name: Run the UI tests
        run: sqiril-copilot test --report=report.html --junit=results.xml
      - uses: actions/upload-artifact@v4
        if: always()
        with:
          name: sqiril-report
          path: |
            report.html
            results.xml
```

This assumes `sqiril-copilot` is already running on that machine. Add a step that starts it if it is not.

## Keep the failures

Failed runs print a screenshot path (in `~/Pictures/Sqiril Copilot` on the runner). The `--report` page already embeds the screenshot, so uploading `report.html` is usually enough.

## Publishing from CI

`sqiril-copilot test --publish=public` runs every test and writes `public/.well-known/sqiril.json` only when all pass. In a pipeline, run it as the test step and deploy in a later step of the same job, so the published file always matches a passing run. See [Publishing your site file]({% link developer/site-file.md %}).
