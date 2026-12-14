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

Open **Files** in the Knowledge group of the control panel and press **Add files**, or drag files onto the page. You can also use `/files add` in the chat. The paperclip in the chat box is different: it attaches a file to one message (see [Attach files to a message]({% link user/copilot.md %}#attach-files-to-a-message)) and does not add it here.

Each file is copied into the Copilot's own folder, `my-files`, inside your data folder (see [Backup, updates and problem reports]({% link user/backup-and-share.md %})). The original stays where it was. There is a 25 MB limit per file and room for 100 files.

## The file manager

The **Files** page lists every file the Copilot holds in one place, in three kinds:

- **My files**: the ones you keep on purpose.
- **From chats**: files you attached to a message, with the name of the chat they came from.
- **Made by the Copilot**: files it created or edited.

Use the tabs to show one kind, the search box to find a file by name, note or chat, and the sort menu for newest, oldest, name or size. Switch between a list and a grid with the buttons beside it. The top right shows how much space the files use.

To **delete** a file, press its bin button or choose **Delete** in the **...** menu. To delete many, tick the boxes and press **Delete** in the bar that appears (**Select all** ticks everything shown). You are always asked first. Deleting removes the file from your computer, together with the first version the Copilot kept if the file was edited, and it cannot be undone. A My files file also stops being available for uploads. The same **Delete** button is at the top of a file's own page.

The **...** menu also has **Open**, **Show in folder** and, for My files, **Rename and add a note**.

## Name it and say what it is for

Every My files file has two boxes, under **Rename and add a note**:

- **Name the Copilot sees**, for example "Resume" (up to 60 characters).
- **What it is for**, for example "Resume for software jobs, 2026" (up to 200 characters).

Fill both in. The Copilot chooses between files using these two boxes, so a clear note helps.

## Look inside a file

Click a file in the list to open it on its own page, with a **Files** button at the top to go back. The same page opens when you click a file card in the chat. Files you attached to messages and ones the Copilot made are in the same list, so you can find them again.

| File | What you see |
|---|---|
| Pictures (PNG, JPG, GIF, WebP, SVG...) | The picture on a checkerboard, so transparent parts show. Click it, or press **Actual size**, to zoom. |
| PDF | Chrome's own PDF viewer, with its page controls and search. |
| CSV and TSV | A table with a sticky header, row numbers, numbers aligned to the right, a search box, and click-to-sort columns. Turn off **First row is the header** if yours has none. The first 20,000 rows are read and 300 shown at a time. |
| Markdown | The formatted page, with a **Source** tab. |
| JSON | Indented and coloured, with line numbers. |
| Text and code (TXT, LOG, HTML, XML, YAML, Python, JavaScript and more) | Plain text with line numbers and a switch to wrap long lines. |
| Word | A white page with headings, bold and italic text, lists and tables. |
| Excel | Each sheet drawn like Excel: column letters and row numbers, dates, currency and percentages as Excel formats them, fills, bold and coloured text, borders, merged cells and column widths. Click a cell to read it, with its formula, in the bar above the sheet. Tabs at the bottom switch sheets, and **Table** switches to a sortable, searchable table. Formulas show the value Excel saved; they are not recalculated. |
| PowerPoint | Each slide as a card with its title, bullets and notes. |
| Anything else | A card with a **Download** button. |

Word, Excel and PowerPoint files are a reading view: pictures, charts and exact layout are not drawn, so use **Download** to see the real file.

The copy and download buttons are at the top of the viewer. Nothing in a file is changed or sent anywhere by looking at it.

## Editing a file

Flip the **View | Edit** switch at the top of the viewer to **Edit**, change what you want and press **Save**. Flip back to **View** to leave without saving. The first version of the file is always kept next to it, so nothing is lost.

| File | How you edit it |
| --- | --- |
| Text, Markdown, CSV, JSON and code | Type in the text box. |
| Word | Click any paragraph, heading or table cell and type. Fonts, pictures and layout stay as they were. |
| PowerPoint | Click a slide title or bullet and type. Notes are read-only. |
| Excel | Select a cell and just start typing, or double-click it, or press Enter or F2, or click the bar above the sheet and type there. A box opens over the cell. Enter saves and moves down, Tab saves and moves right, Alt+Enter adds a line break, and Escape cancels. Arrow keys move around, and Ctrl+Z undoes and Ctrl+Shift+Z redoes (the Undo and Redo buttons do the same), and Delete clears the selected cells. A value starting with `=` becomes a formula. The viewer works the answer out as you type, so `=SUM(B2:B9)` shows its total straight away and cells that read a changed cell update too. It knows about 55 functions: sums and counts (SUM, AVERAGE, MEDIAN, COUNT, SUMIF, SUMIFS, COUNTIF, COUNTIFS, AVERAGEIF, AVERAGEIFS), lookups (VLOOKUP, XLOOKUP, INDEX, MATCH), logic (IF, IFS, IFERROR, AND, OR, NOT), text (LEFT, RIGHT, MID, LEN, UPPER, LOWER, TRIM, SUBSTITUTE, FIND, CONCAT), rounding and dates (ROUND, INT, MOD, DATE, YEAR, MONTH, DAY) and more. Formulas can read other sheets (`Sheet2!B3`, `'Q1 totals'!A1:A9`); functions it does not know keep the value Excel saved. The cell keeps its look, and Excel recalculates the sheet when you open the file. |
| PDF, pictures and anything else | Not editable here. Ask the Copilot to make a new version instead. |

Edited cells and paragraphs are outlined until you save. If a paragraph holds tabs or line breaks, it stays read-only so it can never be matched to the wrong text. If a change cannot be found in the file when you save, the others are still saved and the page tells you which one was left out.

In the Excel view you can also select cells (click, drag or shift-click) and **Copy** them, sort a column **A→Z** or **Z→A**, show **Matching rows** for what you typed in Find, drag a column letter's edge to resize it, and download the sheet as **CSV**. Sorting, filtering and resizing only change what you see, not the file.

If the stored file has gone missing, the row says so; delete it and add it again.

## Convert a file

Open a PDF, Word, Markdown or text file and press **Convert**. Choose Word, PDF, Markdown, plain text or a web page. Sqiril makes a new file in its own folder and opens it, so you can edit it or press **Download**. The original is not changed.

A PDF has no real paragraphs, only text placed on a page. Sqiril rebuilds them from the size and position of the text: larger text becomes a heading, bullets and numbers become lists, and lines that follow closely are joined. Tables, columns and pictures are not rebuilt, so check the result. A scanned PDF (pictures of pages) has no text to take out, and reading it needs OCR, which is not built in.

You can also ask in the chat, for example "turn this PDF into Word". The Copilot converts it the same way and shows the new file as a card. A PDF made this way is plain and meant for reading or printing: headings, lists and text, but not the fonts, pictures or layout of the original.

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
