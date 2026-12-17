---
title: Site packs and maps
parent: User guide
nav_order: 5
description: What Sqiril learns about each website, and the maps that make a repeated task faster.
---

# Site packs and maps
{: .no_toc }

1. TOC
{:toc}

A **site pack** is what Sqiril knows about one website. Sqiril makes one as it works on a site, and uses it every time it works there again. Everything stays on your computer, in `~/.sqiril-copilot/site-packs/<site>/`.

A pack holds:

- **A guide** (`GUIDE.md`): how the site works and how to do each task on it.
- **Tips** (`TIPS.md`): short notes Sqiril picked up after tasks that went well, such as where a button is or which order of steps worked.
- **Maps** (`maps/`): whole tasks written down as steps, so Sqiril can repeat them quickly. See below.
- **Shortcuts** (`shortcuts.json`): addresses that open a result directly, like a search page, so Sqiril does not have to click through.

## Maps

A map is a task on a site, written down step by step: open this page, type into this box, click this button. When the same task comes up again, Sqiril runs the steps itself instead of asking the AI what to do at every step. That is much faster and uses fewer tokens.

### How a map is made

You do not have to do anything. After a task finishes, Sqiril looks at what it did. If the task is one people repeat (a search, a form, a message, an order), it writes the steps down as a map and says so in the chat: *Saved a map for "..." on ... (Site packs → Maps)*.

- **What you typed is never stored.** A search term or a message becomes a blank, such as `{query}` or `{message}`, that is filled in from your next request.
- **A choice that changes each time** (which chat, which result) stays a step for the AI. The map does the rest.
- **No map is made** when the task used a private tab. When the task went across more than one site, took more than 40 actions, or did something a map cannot repeat, the chat says in one line why no map was saved.
- It needs **Learn from my chats and tasks** to be on (on the **Memory** page). It is on by default.

The **Make maps from the guide** button on the Maps tab also writes a map for each task in the site's guide that has none yet.

### How a map is used

When you ask for something, Sqiril checks your words against its maps. If one fits, the AI is told to try it first. The map's plain steps run in code at once, and:

- A step that pays, sends, posts or deletes **still asks you first**.
- If a button was renamed or moved, the AI picks the new one. Next time the map uses it directly.
- If a step cannot be done by code (a canvas, a file picker), the Copilot does that step itself and the map carries on.
- If the map stops, the Copilot finishes the task by hand, and Sqiril uses those steps to fix the map (for a map you edited, it suggests the fix instead).

### Keeping maps working

Each map shows how it is doing: **not run yet**, **working**, **repaired lately** (the site changed and Sqiril found another way), or **failing** (it failed twice in a row because it could not find what it needs). A failing map is not offered for new tasks. A stop that was not the map's fault, such as you saying no to an approval, does not count against it.

A map Sqiril made is kept up to date by Sqiril. A map you edited is yours: Sqiril does not change it, but shows a suggested change with **Accept** and **Dismiss**. After you accept, **Undo** puts the earlier map back.

## The Site packs page

Open **Site packs** in the Knowledge group of the control panel. Each site shows how many operations, maps, shortcuts and tips it has. Use the search box to find a site, and the bin to delete everything Sqiril knows about it (it starts learning the site again on your next task).

Open a site to see three tabs:

- **Overview**: which addresses the pack is used on, the guide, and the tips Sqiril learned. Press **x** on a tip to forget it.
- **Maps**: each map with its health, whether it is *made by Sqiril* or *yours*, its steps, the blanks it needs, and what Sqiril changed. Delete a map with the bin.
- **Permissions**: what Sqiril may do on this site without asking each time. See [Safety, privacy and approvals]({% link user/safety.md %}).

Under **More**:

- **Shortcuts**: each with its status (learned, verified or broken) and how often it worked. A broken shortcut is hidden from Sqiril until a working run replaces it.
- **Files (advanced)**: the pack's files, to read or edit by hand. The whole pack is checked when you save; a change that would break it is refused and the old file is kept. To change a map's steps, edit `maps/<name>.map.json` here. The map then becomes yours.

## Packs from elsewhere

- **From a web project:** **Add a pack from a project...** reads a project's `.sqiril` folder. This is for web developers; see the [developer guide]({% link developer/project-folder.md %}).
- **From the site itself:** a site can publish a guide for Sqiril at `/.well-known/sqiril.json`. With **Use guides websites publish** on (in **Settings**), Sqiril reads it, at most once a day and without your cookies, and lists its tasks with your own.
