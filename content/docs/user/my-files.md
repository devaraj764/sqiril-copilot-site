---
title: My files
parent: User guide
nav_order: 6
---

# My files
{: .no_toc }

1. TOC
{:toc}

**My files** is a small shelf of files you keep in the Copilot: a resume, an ID photo, a cover letter. When a page asks you to upload something, the Copilot picks the one that fits and attaches it, after you approve.

## Add files

Open **My files** in the Knowledge group of the control panel and press **Add files**. You can also use `/files add` in the chat, the paperclip in the chat box, or drop a file on the chat.

Each file is copied into the Copilot's own folder, `my-files`, inside your data folder (see [Backup, updates and problem reports]({% link user/backup-and-share.md %})). The original stays where it was. There is a 25 MB limit per file and room for 100 files.

## Name it and say what it is for

Every file has two boxes:

- **Name the Copilot sees**, for example "Resume" (up to 60 characters).
- **What it is for**, for example "Resume for software jobs, 2026" (up to 200 characters).

Fill both in. The Copilot chooses between files using these two boxes, so a clear note helps. Changes save when you click out of a box.

Each row also has **Show in folder** and **Remove**. If the stored file has gone missing, the row says so; remove it and add it again.

## What the Copilot sees

The Copilot sees only the name, the note and the file name. It does not see what is inside. Text files (such as .txt, .md, .csv, .json) are also kept as Brain documents, so their text is searchable and readable by the Copilot; the row says "also a Brain document". PDFs, Word files and images stay files only.

## How it attaches a file

1. The page asks for a file, for example a resume field on a job form.
2. The Copilot checks your list and picks the best fit.
3. It asks: **Attach "Resume" (resume.pdf) to the site?** You choose Allow once, or Deny. Nothing is attached without that answer.
4. It fills the page's file field. This works with a normal file field (including a hidden one), with an Attach button, and inside embedded forms. It checks that the file type is one the field accepts.
5. It looks at the page afterwards to check the file name shows.

If you have no files yet, the Copilot tells you to add one or to attach it yourself.

## Limits

- Only General and Work modes can upload. Research and Teach cannot.
- Uploads are disabled in private tabs.
- It can also attach a file by its full path, but it asks you first and shows the path and size.
- If a site's upload field is unusual, attaching can fail. Say so in the chat and attach the file yourself.

{: .note }
Your files stay on your computer. They leave it only when you approve an upload to a site.

See also [Safety, privacy and approvals]({% link user/safety.md %}).
