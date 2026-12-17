---
title: Watchers and schedules
parent: User guide
nav_order: 8
---

# Watchers and schedules
{: .no_toc }

1. TOC
{:toc}

Two features help with things that happen later: **page watchers** tell you when a page changes, and **reminders** nudge you to repeat a task. Neither one lets the Copilot act on its own. Both are listed on the Brain page, in the **Reminders & watchers** tab.

## Page watchers

A watcher checks a page, or one part of it, in the background and shows a Chrome notification when your condition becomes true.

### Set one up

Ask in the chat while the page is open:

- "Tell me when this price drops below 2,000."
- "Tell me when this is back in stock."
- "Tell me when this page changes."

The Copilot shows what it will watch and how often, and waits for your approval. To watch one part of a page, such as a price, it picks that element; otherwise it watches the whole page.

### What it can wait for

- **A change**: any new text. On a whole page, lines that differ only in digits (a clock, "7 min ago", a view count) are ignored.
- **Text appears**, or **text goes away**.
- **A number drops below** or **goes above** a value. It reads the first number in the watched part and understands formats like 1,299.50 and 1.299,00.

### How often, and how you hear

Choose Every 15 minutes, Hourly, Every 6 hours or Daily. The default is hourly. The app checks what is due every half minute while Chrome is connected, reads the page in a hidden tab with your normal sign-ins, and uses no AI. A condition notifies once when it becomes true, not on every check. A change watcher notifies on every change. If a check fails, you get one "Could not check" notice.

### Manage them

On the **Reminders & watchers** page you can change how often, press **Check now**, or remove one. Each row shows what it waits for, the site, the current number if it is a price watcher, and when it last checked.

### Limits

- At most 30 watchers.
- Only http and https pages. Private tabs cannot be watched.
- Chrome must be running and connected, and the Sqiril Copilot app must be running (it stays in the tray when you close its window). Nothing is checked while they are off.
- A number watcher needs a number in the chosen part of the page.

## Reminders (recurring tasks)

A reminder is a task you want to repeat: "check this page every day".

### Set one up

In the chat: `/remind daily check the price on https://example.com/item`. Use hourly, daily or weekly. `/remind list` shows them and `/remind remove 2` deletes the second. You can also add one on the Brain page, or ask in plain words; the Copilot asks you to confirm.

### What happens when one is due

You get a Chrome notification titled "Reminder" with the task text, and the side panel shows a **Run** button. Clicking Run starts the Copilot on it. **It never runs by itself**, because the Copilot works in the tab you are looking at. If you ignore it, nothing happens. After you run or dismiss it, the next one is set from that moment.

On the **Reminders & watchers** page you can change the frequency, press Run now, or delete a reminder. You can have up to 20.

{: .note }
Use a watcher when you only need to know that something changed. Use a reminder when you want to do a task again.
