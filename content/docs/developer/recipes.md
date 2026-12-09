---
title: Test recipes
parent: Developer guide
nav_order: 7
---

# Test recipes
{: .no_toc }

Patterns for common cases. The full list of sentences is in the [Sentence reference]({% link developer/sentence-reference.md %}); how to run a test is in [Writing and running tests]({% link developer/writing-tests.md %}).

1. TOC
{:toc}

## A form shows its validation errors

```markdown
# Signup validation
start: http://localhost:5173/signup

1. Start as a new visitor
2. Click button "Create account"
3. Expect the text "Email is required"
4. Type "not-an-email" into "Email"
5. Click button "Create account"
6. Expect the text "Enter a valid email"
7. Expect no console errors
```

## Log in and check the cookie

```markdown
# Login sets a safe session cookie
start: http://localhost:5173/login

1. Start as a new visitor
2. Type "dev@example.com" into "Email"
3. Type "correct horse" into "Password" and press Enter
4. Wait for the URL to contain "/dashboard"
5. Expect the text "Welcome back"
6. Expect cookie "session" secure http only same site lax
7. Expect no failed requests
```

Log in through the page like a user does. Use a test account on your dev server, never real credentials. `Start as a new visitor` clears this site's cookies in your own Chrome, so you are signed out of it afterwards.

## A request is sent exactly once

```markdown
# Place order sends one request
start: http://localhost:5173/cart

1. Click button "Place order"
2. Expect the text "Thank you!"
3. Expect POST /api/order returns 200 once
```

If a double submit bug sends two requests, `once` fails. Other forms: `a request to /api/x`, `never`, `3 times`, and `returns 500`.

## An error is handled, not hidden

```markdown
# Server error shows a message
start: http://localhost:5173/

1. When POST /api/order returns 500
2. Click button "Place order"
3. Expect the text "Something went wrong"
4. Expect POST /api/order returns 500 once
5. Expect no text "undefined"
```

`When … returns 500` fakes the server's answer, so you need no special server mode. Pair a UI message with the request status so a hidden 500 cannot pass as success. The same works for empty lists (`returns 200 with []`), slow answers (`takes 3 seconds`, then expect the spinner) and no network (`fails`).

## A cookie banner that may or may not show

```markdown
# Home loads
start: http://localhost:5173/

1. Click button "Accept" (if shown)
2. Expect the text "Featured products"
```

`(if shown)` skips the step silently when the element is not on the page after 1.5 seconds. Use it only for things that really are optional.

## Several identical buttons

```markdown
# Add the second item
start: http://localhost:5173/

1. Click button "Add to cart" in "Ceramic Mug"
2. Click button "Add to cart" number 2
3. Expect the text "2 items"
```

`in "Card or row"` narrows by the container's text, `number N` picks the Nth match. Either is better than a CSS selector.

## Hover menus and tooltips

```markdown
# Menu opens on hover
start: http://localhost:5173/

1. Hover over link "Products"
2. Expect "Mugs" to be visible
3. Click link "Mugs"
4. Expect the URL to contain "/products/mugs"
```

## Search as you type

```markdown
# Search suggestions
start: http://localhost:5173/

1. Type "mu" into "Search" key by key
2. Wait for the text "Ceramic Mug"
3. Press ArrowDown
4. Press Enter
5. Expect the URL to contain "/products/ceramic-mug"
```

`key by key` sends real key presses, so handlers on `keydown` and `keyup` run. The default `Type` sets the value and fires `input` and `change`, which is faster and enough for most forms.

## State is cleared after logout

```markdown
# Logout clears the session
start: http://localhost:5173/dashboard

1. Click button "Log out"
2. Expect the URL to contain "/login"
3. Expect cookie "session" is missing
4. Expect local storage "user" is missing
```

## Waiting for something slow

```markdown
# Report is generated
start: http://localhost:5173/reports

1. Click button "Generate"
2. Wait for the text "Report ready"
3. Screenshot "report"
4. Expect "Download" to be visible
```

Every step already waits for its target to be shown, enabled and not covered, so you rarely need an explicit wait. Use `Wait for the text` for results that appear later without a click.

## The mobile layout works

```markdown
# Mobile menu
start: http://localhost:5173/
device: phone

1. Expect "Desktop menu" to be hidden
2. Click button "Open menu"
3. Click link "Pricing"
4. Expect the URL to contain "/pricing"
```

The page loads with a phone's screen, touch and user agent, so CSS media queries, `pointer: coarse` and server-side mobile detection all see a phone. Keep one file per device when both layouts matter.

## Run the same test against different environments

```markdown
# Home loads
start: http://localhost:{port}/

1. Expect the text "Featured products"
```

```
sqiril-copilot test tests/home.md port=5173
```

`{name}` placeholders in `start:` and in `Go to` lines are filled from `name=value` on the command line.
