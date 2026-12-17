---
title: Apps
parent: User guide
nav_order: 4
description: Add-ons that let the Copilot work with your Word and Excel files.
---

# Apps
{: .no_toc }

1. TOC
{:toc}

Apps are add-ons that give the Copilot new abilities. Open **Apps** in the Tools group of the control panel.

## The apps that come with Sqiril

| App | What the Copilot can do with it |
|---|---|
| **Word documents** | Read a Word (`.docx`) file, make a new one from text, and replace text inside one. |
| **Excel spreadsheets** | Read the sheets and cells of an Excel (`.xlsx`) file, make a new one from a table, and change cells. |

Changes are saved as a copy unless you tell it to overwrite the original.

## Install an app

1. Press **Install** on the app.
2. Read what it can do. Each tool is listed, and the ones that change files are marked.
3. Choose the **folders it may use**, one full path per line. It can only open files inside these folders, not your whole home folder and not Sqiril's own data folder.
4. Press **Install**.

Anything that changes a file asks you first. Use **Change** to edit the folders later, the switch to turn an app off, and the bin to remove it. Files it made stay in your folders.

## More apps

- **More apps from the Sqiril apps list** shows apps published with Sqiril's releases. Each one is checked against its fingerprint after download and shown to you before anything is installed.
- **Install from a folder** is for an app you built or one someone gave you: a folder with an `app.json` and its program.

{: .warning }
An app is a small program that runs on your computer as you. Sqiril does not sandbox it. Install only apps you trust.
