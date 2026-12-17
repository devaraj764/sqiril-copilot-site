---
title: Writing an app
parent: Developer guide
nav_order: 10
---

# Writing an app
{: .no_toc }

An app gives the Copilot a few new tools, such as reading and editing one kind of file. People install it from **Apps** in Sqiril Copilot. This page shows the format and how to get an app on the [apps list](../../apps/).

## What an app is

A folder with an `app.json` and one program. Sqiril runs the program on the Node that comes with it and talks to it over standard input and output, using the Model Context Protocol (MCP). Each tool the app offers shows up to the Copilot like any other tool; tools that change something ask you first.

```json
{
  "id": "docx-manager",
  "name": "Word documents",
  "version": "1.0.0",
  "description": "Lets the Copilot read, make and edit Word (.docx) files in the folders you choose.",
  "about": "A longer line shown on the install screen.",
  "author": "Your name",
  "homepage": "https://example.com/your-app",
  "license": "MIT",
  "icon": "icon.svg",
  "minSqirilVersion": "0.1.0",
  "run": { "command": "node", "args": ["server.mjs"] },
  "folders": true,
  "tools": [
    { "name": "docx_read", "does": "Read the text of a Word file", "changes": false },
    { "name": "docx_create", "does": "Make a new Word file from text", "changes": true }
  ]
}
```

| Field | Rules |
|---|---|
| `id` | Lower case letters, digits and hyphens, up to 25 characters. |
| `version` | Three numbers, like `1.0.0`. |
| `icon` | A `.svg` or `.png` file in the folder, under 64 KB. An SVG may not contain scripts, links or embedded images. |
| `run` | Always `node` and one script inside the folder. |
| `folders` | `true` if the app works on files: the install screen asks which folders it may use and passes them in the `SQIRIL_APP_FOLDERS` environment variable (separated like `PATH`). |
| `tools` | Every tool the app offers, each saying whether it `changes` anything. A tool that is not listed stays off. |

## Keep to the folders

An app should open files only inside the folders it was given. Sqiril passes them to the program, but it does not enforce them: **an app is not sandboxed**, and a program that ignores the list can read what you can. That is why the install screen says so, and why you should only install apps you trust.

## Make it self-contained

An app downloaded from the list is copied into Sqiril's data folder and run from there, so it cannot use any libraries except Node's own. Bundle yours into one file, for example with `esbuild` or `rolldown`. Sqiril's own builder does this for the apps it ships: in the Sqiril repository, `node scripts/build-apps.mjs <folder>` bundles each app, zips it with its `app.json` and icon, and writes an `index.json`.

## Where the list lives

The apps that come with Sqiril are built by its release workflow: each release bundles every app in `packages/core/apps`, zips it, and attaches the zips and an `apps-index.json` to the release on GitHub. Sqiril's Apps page reads the list from the newest release, and the [apps page](../../apps/) on this site shows the same list. Nothing is copied by hand.

The list has one entry per app: `id`, `name`, `version`, `description`, `author`, `license`, `homepage`, `minSqirilVersion`, `icon` (a `data:image/svg+xml;base64,…` address), `url` (the zip, next to the list), `sha256` and `size`.

Sqiril downloads the zip, checks it against the `sha256`, checks that every file name stays inside the folder, and checks that `app.json` says the same id and version as the list, before it shows the install screen. The fingerprint proves the file is the one that was listed; it does not prove the program is safe.

Until there is a place for other people's apps, put yours in a folder and install it from **Apps > An app from a folder**. To have an app shipped with Sqiril, open a pull request that adds it under `packages/core/apps` in the [Sqiril repository](https://github.com/devaraj764/SqirilCopilot).
