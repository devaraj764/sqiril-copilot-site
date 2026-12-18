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

Sqiril runs every app in Node's sandbox. The app can read its own files, and read and change only the folders the person chose; anything else, starting other programs and native add-ons are refused. It can still use the internet, so the install screen says so. Ask for files only inside the folders you were given and answer "outside the folders you allowed" plainly when a path is not.

Sqiril starts an app when the Copilot first calls one of its tools and stops it after a minute without calls, so an app uses no memory while it is idle. Keep start-up fast: load big libraries only when a tool needs them.

## Make it self-contained

An app downloaded from the list is copied into Sqiril's data folder and run from there, so it cannot use any libraries except Node's own. Bundle yours, for example with `rolldown` or `esbuild`, and zip the result with its `app.json` and icon at the top of the zip. [File tools](https://github.com/devaraj764/sqiril-file-tools) is a complete example: `scripts/build.mjs` bundles the app (libraries in separate files that load when needed), zips it, and writes the release's `index-entry.json`.

## Put it on the apps list

Each app lives in its own GitHub repo and publishes itself. Neither Sqiril nor this site has to be rebuilt: a new app or version appears in Sqiril's Apps page within ten minutes of its release.

1. **Ask to be a publisher.** Open an issue in the [Sqiril repository](https://github.com/devaraj764/SqirilCopilot) with your app's repo. Only repos on the publishers list can publish, and the first repo to publish an app id owns it.
2. **Release from a tag.** Your release workflow builds and tests the app, attaches the zip and `index-entry.json` to a GitHub release, then sends the entry to the list. Copy File tools' [release workflow](https://github.com/devaraj764/sqiril-file-tools/blob/main/.github/workflows/release.yml) and `scripts/publish.mjs`, and set the repo variable `SQIRIL_APPS_API` to this site's address. The workflow needs `permissions: id-token: write`.
3. **The list checks it.** No password or key is stored in your repo: GitHub signs a token that names your repo and tag, and the list checks that signature. It then downloads the zip from your release for that tag, and accepts it only if the size and SHA-256 match the entry and the zip's `app.json` says the same id and version. A version never changes once published; to fix one, publish a new version.

The list is a small database behind this site, open to read:

| Address | What it gives |
|---|---|
| `/apps-index.json` | The list Sqiril reads: the newest version of every app |
| `/api/apps` | Every app on the list |
| `/api/apps/<id>` | One app with all its versions |
| `/apps/download/<id>-<version>.zip` | The download; it sends you on to the zip on the app's GitHub release |
| `POST /api/publish` | Used by release workflows, as above |

Each entry has `id`, `name`, `version`, `description`, `author`, `license`, `homepage`, `minSqirilVersion`, `icon` (a `data:image/svg+xml;base64,…` address), `url`, `sha256` and `size`.

Sqiril downloads the zip, checks it against the `sha256`, checks that every file name stays inside the folder, and checks that `app.json` says the same id and version as the list, before it shows the install screen. The fingerprint proves the file is the one that was listed; it does not prove the program is safe.

While you build an app, install it from a folder instead: **Apps > An app from a folder**.
