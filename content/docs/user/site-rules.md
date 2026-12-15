---
title: Sites that limit automation
parent: User guide
nav_order: 8
description: Many websites forbid bots in their rules. How Sqiril warns you, what it checks by itself, and how to stay on the safe side.
---

# Sites that limit automation
{: .no_toc }

1. TOC
{:toc}

Sqiril Copilot works in your own signed-in Chrome, the way you would. Even so, many websites write in their rules that **automated use is not allowed**, and they can limit or close an account that breaks those rules. The risk is to **your account**, so Sqiril tells you before it matters. It never blocks you: the choice is yours.

## What the big sites say

These notes follow each site's own published rules (checked in December 2026). Rules change, so read the current text on the site.

| Site | What its rules say | Safer way to use Sqiril there |
| --- | --- | --- |
| X (Twitter) | [Automation rules](https://help.x.com/en/rules-and-policies/x-automation): scripting or automating the website is prohibited, and accounts that do it can be suspended. | Read and draft with Sqiril, and post yourself, or use X's official API. |
| LinkedIn | [Prohibited software and extensions](https://www.linkedin.com/help/linkedin/answer/a1341387): third-party bots and extensions that automate activity are not allowed, and accounts that use them can be restricted or closed. | Reading and drafting only. Avoid bulk invitations, messages or profile visits. |
| Reddit | [User Agreement](https://www.redditinc.com/policies/user-agreement): automated access outside its approved API and policies can be rate-limited or blocked. | Read and draft, and post yourself. |
| Facebook, Instagram, TikTok | Most social networks restrict automated activity. | Check the site's terms before letting Sqiril post, follow or message in bulk. |

## How Sqiril warns you

- **In Chrome's side panel**, an amber note appears at the top while you are on one of these sites. **Got it** hides it for that site.
- **In the chat**, the first time the Copilot acts on one of these sites in a task, a "Heads-up" line shows in its work log.
- **On the approval card**, when an action there would send or post something, the heads-up is part of the question.
- **The Copilot itself** is told to keep to the few actions you asked for on these sites and never to run bulk actions there, such as many posts, likes, follows or messages in a row.

## It also checks other sites by itself

The first time the Copilot works on any other website, it reads two pages that the site publishes for everyone, **robots.txt** and its **Terms** page, the same pages you could open yourself. It does this on your computer, without your cookies, and it sends nothing about you. If robots.txt asks automated visitors to stay out, or the Terms contain a sentence that forbids bots, scraping or automation, you get a heads-up with that sentence and a link to the page.

- It is **plain text matching**, not a legal review. Many terms pages are drawn by script and cannot be read this way, so no warning does not mean the site allows automation.
- The result is kept for **14 days** in `~/.sqiril-copilot/site-terms.json`, so a site is checked once, not every task.
- It never contacts local or private addresses, only public websites over https.
- To turn it off, open **Settings** in the control panel and switch off **Check each site's rules for automation limits**. The warnings for X, LinkedIn, Reddit and the other big social networks stay on, because they need no request.

## Tips for staying safe

1. Use Sqiril to **read, summarize and draft** on social networks. Press the final Post or Send yourself.
2. Keep to **one or two actions** you asked for. Bulk activity is what gets accounts flagged.
3. Prefer a site's **official API** when it has one. Connect it in Connectors, and Sqiril uses it instead of clicking.
4. Do not use a work or business account on a site that forbids automation, unless your company says it is fine.
