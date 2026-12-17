---
title: Using the Copilot
parent: User guide
nav_order: 1
description: The chat, the coding agent it runs on, modes and slash commands.
---

# Using the Copilot
{: .no_toc }

1. TOC
{:toc}

The Copilot is a chat in Chrome's side panel that can read the page you are on and act in it the way you would.

## Ask for something

Click the Sqiril icon to open the panel, type, and press Enter.

| Ask | What happens |
|---|---|
| *What is this page about?* | It reads the page and answers. |
| *Open the pricing page of this site and compare the plans.* | It navigates, reads and summarizes. |
| *Fill in this form with my usual details.* | It uses what it remembers about you, and asks about anything it does not know. |
| *Attach my résumé.* | It picks a file from [My files]({% link user/my-files.md %}) and asks before attaching it. |
| *Tell me when this price drops below 2,000.* | It sets a [watcher]({% link user/watchers-and-schedules.md %}) after you approve. |

While it works you can type another message to correct it, or press **Stop**. If it needs a decision only you can make, it asks in the chat. Anything with side effects (a terminal command, attaching a file, buying, sending or deleting) asks first: see [Safety, privacy and approvals]({% link user/safety.md %}).

The extension acts only on **tabs it opened, or tabs you pressed Allow on**. Your other tabs are not visible to it.

A task you have done before on a site is often faster the next time, because Sqiril saved it as a map. See [Site packs and maps]({% link user/site-packs.md %}#maps).

## Who has the tab

You can always tell when the Copilot is working in a tab, and take it back.

- **On the page.** While a task runs, the tab gets a glowing orange border around the whole window and a small bar at the top, "Sqiril is controlling this tab", with **Pause** and **Take over**. It is built so the page cannot read or restyle it. If your system has "reduce motion" on, the border stays steady instead of moving. While it works, the tab also sits in an orange **Sqiril** group in Chrome's tab strip. When the task ends the tab leaves the group and goes back to where it was.
- **Pause** holds the task before its next step. **Take over** does the same and brings the tab to the front so you can use it. While paused the border stops moving and the bar says "Paused. You have control of this tab." Press **Resume** (on the page or in the chat) and it carries on from the page as you left it.
- **When it needs you**, for an approval or a question, the border goes still and faint and the bar says "Sqiril needs you", with the question and an **Open chat** button. The animation stops because nothing is happening until you answer.
- **When it is done**, the bar says "Sqiril is done. This tab is yours." (or "Stopped.") and then everything disappears by itself.
- **In the chat.** Above the message box a strip shows "Working in `site`" (plus how many other tabs), with the same Pause and Take over buttons. Open it to see every tab the Copilot is controlling and press **x** to stop controlling one. The tab the task is working in right now cannot be released until you pause or stop.

Sign-in pages, CAPTCHAs and codes are handled the same way: it hands the tab to you, waits, and carries on when you press Resume or answer in the chat.

## Doing it on your computer instead of a website

Some jobs are quicker and more exact on your own computer than in a web app: sorting, merging, cleaning or summing data, converting a PDF or CSV, bulk renaming, making a report. The Copilot weighs the routes in this order: an API you connected, then work on your computer, then the website.

- **You only want the answer or a file.** It does the work locally with a short Python script (standard library only unless you agree to install something) and hands you the result. **Every command is shown to you and runs only if you approve it.**
- **You want the change on the website.** It still does the heavy part locally, then puts the result there with as little clicking as it can: attaching a file where the site can import one (a CSV into a sheet, for example), or typing in the finished values for a small result.
- **It stays on the site** when the result has to stay live there (formulas that keep recalculating, shared or collaborative content, anything someone else sees change), or when you asked for it there.
- **Large data.** Past a few hundred cells it asks you to download the file and give its path, rather than passing the data through commands.

If it isn't clear which you want and it matters, it asks one short question. Say "locally" or "on the site" to decide it yourself.

## When a page is hard to work with

Some pages can't be read like a normal page: a canvas app (Google Sheets, Figma, a map or a drawing tool) draws its contents instead of using text and buttons. Two things help the Copilot cope.

- **It's told when a page is mostly a canvas.** If most of the view is a canvas and there is little else to click, the Copilot gets a note saying so. It then reads with `read_sheet`, `copy_selection` or a screenshot, acts with coordinates and key presses, and checks after every action. It is also pointed to the better routes: a connected API, or exporting the file, changing it on your computer and importing it back.
- **It stops going in circles.** If the same action fails twice, or does nothing twice (the page looks exactly the same), the Copilot is told to stop repeating it, look once in a different way, and then tell you in one line what isn't working and offer choices: do this step yourself and let it continue, try another way, or stop. A third identical try is refused. Several looks in a row without an action get a nudge too.

This never ends a task by itself, and it doesn't apply to things that legitimately repeat, such as pressing an arrow key several times in a spreadsheet or clicking "Next" through pages that change.

The checks are rules of thumb: some canvas pages won't be recognised, and a few normal pages may be flagged.

## Attach files to a message

Press the paperclip in the chat box, drop files on the chat, or paste a picture, and the files appear as small cards above the message box, like in ChatGPT. Press **x** on a card to take one back. When you send, the files show inside your message, and clicking one opens it on the Files page of the control panel (see [look inside a file]({% link user/my-files.md %}#look-inside-a-file)).

- **The Copilot knows about them.** It is told each file's exact place on your computer, so it does not go searching for it, and small text files (CSV, TXT, Markdown, JSON, code and similar, up to 40 KB) arrive with their contents. Follow-up messages in the same chat still know about the files.
- **PDF, Word, Excel and PowerPoint** are read when you attach them: the text is taken out and sent with your message (layout and pictures are not included). A PDF needs the free `pdftotext` tool (part of Poppler) on your computer. A scanned PDF has no text to read.
- **Nothing goes to My files.** Attached files belong to the chat and are deleted when you delete the chat. Up to 10 files and 25 MB each per message. Use **My files** for things like a resume that the Copilot attaches to websites for you.
- **Upload to a site.** If you ask it to upload an attached file to a page, that works too, after you approve the upload.
- **Use a file you already have.** Type **@** in the message box (or press the **@** button) to pick a file from My files, an earlier chat or one the Copilot made. It is attached the same way as a new file, so you do not have to find it again.

## Files the Copilot makes or changes

When you ask it to write or change a document, it shows the result in the chat as a card. Click the card and the file opens on the **Files** page of the control panel, in a new tab.

If the file is one you added (attached to a chat, or kept in My files), the Copilot asks **once per task** whether to **edit the original** or **make a new copy**, and uses your answer for the other files in that task. When you choose the original, the first version is kept, so you can get it back. Files the Copilot made itself are simply changed in place, so you don't end up with a new copy after every edit.

- **Word, Excel and PowerPoint:** it can change text inside an existing file (a résumé, a spreadsheet, a slide deck). Formatting, pictures and formulas stay as they were. It can also write a new Word file (from headings, bullets and bold text) or a new Excel file (from a table).
- **Text files** (Markdown, CSV, TXT, JSON, HTML): it can write or change them. Open one in the viewer and flip the **View | Edit** switch to **Edit** to change it yourself, then **Save**. The first version is kept.
- **PDF:** a PDF cannot be edited reliably. It reads the PDF and writes the improved version as a new Word file, and says so.
- **Real edits, with Document tools.** For changes the simple route cannot do (centering or bold, fonts, text inside the PDF itself, tables, Excel formulas, new slides), the Copilot asks you first: *"Set up Document tools?"* If you agree, Sqiril makes a private Python environment inside its own folder with `python-docx`, `openpyxl`, `python-pptx` and `PyMuPDF` (about 110 MB, downloaded once from pypi.org). Nothing is installed on your system. Then it writes a short script, which you approve like any command, and the result shows up as a card. If you say no, it does what it can without them and tells you what it could not do.
- **It checks its own work.** After a change the Copilot reads the saved file back (headings, alignment, bold, sheets, slides) and compares it with what you asked for. If your name should be centered and the file says it is aligned left, it fixes it before telling you it is done.
- **What it needs.** Python 3.9 or newer, with `venv` and `pip`. On Windows install Python from python.org (tick "Add python.exe to PATH"); on a Mac, `brew install python` or python.org; on Debian or Ubuntu, `sudo apt install python3 python3-venv python3-pip`. If something is missing or too old, the Copilot tells you exactly what to install.
- **A PDF edited this way** can show different fonts or spacing in the changed lines. Read it before you send it.
- **Where they are kept:** always in Sqiril's own folder on your computer, never in a temporary folder or next to your original. They stay there when you delete the chat.

## Your chats and folders

The side panel opens where you left off: on the chat that was open when you closed it, or on a new chat if that is where you were. Every chat is saved. Press the chat-bubble icon at the top of the side panel to see them, search them, and open one to carry on where you left off.

- **Folders.** Press the folder-plus button next to the search box and name a folder, for example "Trips" or "Client work". **Drag a chat onto a folder** to put it there, and drag it onto the empty part of the list to take it out. You can also use the folder button on its row, or right-click the chat and choose **Move to**. **Move to a new folder** makes one on the spot, and **Remove from folder** puts the chat back in the main list.
- **Start a chat in a folder.** Press the **+** on the folder's row (or right-click it and choose **New chat in this folder**). The side panel opens a fresh chat, and it is filed in that folder as soon as you send your first message.
- **Open and close.** A folder opens and closes with a click, and Chrome remembers which are open. Chats in no folder are listed below the folders, newest first.
- **Rename or delete.** Use the pencil and bin on a folder, or right-click it. Deleting a folder never deletes its chats: they go back to the main list.
- **Search** looks through all your chats, in folders or not, and shows the folder name on each result.
- A chat stays in its folder as you keep adding messages to it.

## The coding agent

Two different things are called "agent" here. The **coding agent** is the program that does the thinking: Claude Code (the default), Codex, Gemini CLI, Antigravity or OpenCode. A **mode** is a focus inside the chat: General, Research, Work or Teach. You choose both.

### Sqiril holds no AI keys

The Copilot never asks for an API key and never talks to an AI service itself. It runs the coding agent already installed on your computer, using the sign-in you already made there. The agent controls Chrome through a private connection that works only on this computer and only while a task runs. Model, thinking depth and billing are managed by the agent.

What each agent is held back from while it works for the Copilot:

- **Claude Code**: its files, terminal and web tools are switched off.
- **Codex**: its terminal is limited to read-only.
- **Gemini CLI**: only the Sqiril tools are offered to it, so its own shell, file and web tools do not exist for the run.
- **Antigravity**: anything except the browser tools is blocked while a task runs.
- **OpenCode**: its shell, file editing and web fetch are denied.

### Choose an agent and a model

In the side panel, use the box labelled with the agent's name to switch coding agents. Agents not found on your computer are greyed out as "Not installed on this computer". Next to it, a second box picks the model; leave it empty to use the agent's own default. Both are disabled while a task is running. You can also pick them in [Settings]({% link user/settings.md %}).

### Install a coding agent

If the agent you choose is missing, Settings shows "wasn't found on this computer" and an install button. It runs only fixed commands:

- Claude Code: `npm install -g @anthropic-ai/claude-code`
- Codex: `npm install -g @openai/codex`
- Gemini CLI: `npm install -g @google/gemini-cli`. Run `gemini` once in a terminal to sign in, or set `GEMINI_API_KEY`.
- OpenCode: a curl installer script on Linux and macOS; on Windows it opens opencode.ai.
- Antigravity: opens its download page. It provides the `agy` command.

npm (or curl) must already be on your computer, and the install is stopped after five minutes. If it fails you get a plain hint, such as a permissions problem with npm's global folder. After it finishes, run the agent once in a terminal to sign in, then reopen the page.

## Modes

Switch with the mode menu in the chat, or with a slash command. Add a task after the command to run it right away, for example `/research best budget laptops 2026`.

- **General**: everyday browsing and questions. The only mode that can run terminal commands, and each one asks first.
- **Research**: reads several sources, compares them and cites each. Read-only: no terminal, uploads, keyboard form filling, reminders or saving to memory.
- **Work**: email, docs, sheets, tickets and dashboards. Checks names, dates and amounts, and asks before sending, sharing, deleting or changing shared data. No terminal.
- **Teach**: you show it a task once, or it explores, and it saves a guide. No terminal, uploads or reminders. See [Show it a task once]({% link user/show-me.md %}).

A mode removes tools; it is not only advice. The Copilot is not even shown the tools a mode does not allow.

## Slash commands

Type `/` in the chat to see the list. Press Tab to complete.

- `/general`, `/research`, `/work`, `/teach`: switch mode.
- `/record <task>`: switch to Teach and show it a task once.
- `/remind <hourly|daily|weekly> <task>`, `/remind list`, `/remind remove <number>`: see [Watchers and schedules]({% link user/watchers-and-schedules.md %}).
- `/files` and `/files add`: see [My files]({% link user/my-files.md %}).
- `/remember <fact>`: save a fact about you.
- `/save`: save the current page to the Brain.
- `/summarize`: summarize the page, without the chat history.
- `/solo <task>`: run a task without sending the chat history.
- `/compact`: shrink a long chat into short notes to save tokens.
- `/explain-sitemap [focus]`: explain how the current site is laid out.
- `/activity` and `/activity clear`: see or erase the activity log.
- `/help`: list the commands.

In a new chat, the suggestions under the message box include tasks from the guide of the site you are on.

### Settings from the chat

These are for you to type. The Copilot itself has no tool to read or change settings, so a web page cannot talk it into switching anything.

- `/status`: the coding agent, model and mode in use, whether Hybrid Brain is on, which connectors are connected, and how many reminders you have.
- `/agent` lists the coding agents and which are installed; `/agent codex` switches to one for your next message.
- `/model` lists the current agent's models; `/model <name>` picks one (part of the name is enough) and `/model default` goes back to the agent's own setting.
- `/settings [page]`: open the control panel on Settings, or on `ai` (Models & agents), `brain`, `memory`, `reminders`, `connectors`, `mcpservers`, `packs`, `files`, `usage`, `mcp` (coding agents), `updates`, `setup`, `health` (Health & activity), `webtest` or `overview`.

`/agent` and `/model` wait while a task is running. Everything else (Hybrid Brain, memory, connector keys, MCP servers, apps, site packs) is changed in the control panel.
