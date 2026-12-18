---
title: Apps
parent: User guide
nav_order: 4
description: Add-ons that let the Copilot preview, manage and edit your files.
---

# Apps
{: .no_toc }

1. TOC
{:toc}

Apps are add-ons that give the Copilot new abilities. Open **Apps** in the Tools group of the control panel.

## File tools

**File tools** is Sqiril's own app for files. It is on the apps list, under **Available**.

| Kind of file | What the Copilot can do with it |
|---|---|
| Any file or folder | Preview it, find, list, copy, move, rename, make folders, and delete. Deleted items go to a **Deleted by Sqiril** folder, so you can get them back. |
| Word (`.docx`) | Read, make from text, replace text. |
| Excel (`.xlsx`) | Read sheets, make from a table, change cells. |
| Other spreadsheets (`.xls`, `.ods`, `.numbers`, `.csv`) | Read, or turn into `.xlsx`, `.ods` or `.csv`. |
| Old Word (`.doc`) | Read the text. |
| PowerPoint (`.pptx`) | Read slides and speaker notes, make a deck, replace text. |
| PDF | Join, split, rotate, keep or remove pages, and make a PDF from pictures. |
| Pictures (PNG, JPEG, GIF, BMP, TIFF) | Resize, crop, turn, flip, and change the format. |
| Zip | List, unpack, and make. |

Changes are saved as a copy unless you tell it to replace the original.

{: .note }
If you installed the older **Word documents** or **Excel spreadsheets** app, the Apps page shows it as replaced and its tools are off. Remove it and install **File tools**: it has the same tools.

## Install an app

1. Press **Install** on the app.
2. Read what it can do. Each tool is listed, and the ones that change files are marked.
3. Choose the **folders it may use**, one full path per line. It can only open files inside these folders, not your whole home folder and not Sqiril's own data folder.
4. Press **Install**.

Anything that changes a file asks you first. Use **Change** to edit the folders later, the switch to turn an app off, and the bin to remove it. Files it made stay in your folders.

Sqiril starts an app when the Copilot first needs it and stops it after a minute of quiet, so an app uses no memory while idle.

## More apps

- **Available** shows the Sqiril apps list. Each app is built in its own public repository, checked against its fingerprint after download, and shown to you before anything is installed.
- **Install from a folder** is for an app you built or one someone gave you: a folder with an `app.json` and its program.

{: .warning }
An app is a small program that runs on your computer. Sqiril starts it in a sandbox: it can read and change only its own files and the folders you chose, and it cannot start other programs. It can still use the internet, so install only apps you trust.

## Site guides and plugins

The Apps page also lists what makers publish on the [Sqiril site](/apps/), under the apps:

- **Site guides** teach the Copilot how to use one website. Press **Get** to see which site it is for, then **Add**. It appears under Site packs.
- **Plugins** connect the Copilot to another service through MCP. Press **Get** to see the address it connects to, or the program it runs, then **Add**. It appears under MCP servers with every tool off: turn on the tools you want there, and fill in any settings it needs.

{: .warning }
A plugin that runs a program is not sandboxed like an app: it runs with your access. Add it only if you trust its maker.
