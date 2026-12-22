# CXTHub's e-mails

One frame, and every e-mail built from it. An e-mail looks like a page of CXTHub: soft
white, the logo's black, square corners, hairlines, everything at the left.

**State.** The frame and the first three e-mails are here: A1 (in two versions), B3 and C1.
The others (A2, B1, B2, B4, C2, D1 to D4, E1) follow when these are approved.

| Where | What |
|---|---|
| `layout.html` | the frame, and below it each part once |
| `emails.json` | the words of every e-mail and its sample values |
| `templates/` | what the server sends: an `.html` and a `.txt` for each e-mail, with `{{name}}` where a value goes |
| `samples/` | the same with invented values, to look at |
| `screenshots/` | each sample at 600px and 375px, light and dark |
| `logo.png` | the logo, to be served at `https://cxthub.io/email/logo.png` |

`templates/` and `samples/` are written by `node scripts/emails.mjs`. Change the look in
`layout.html` and the words in `emails.json`, never the results.

## Subjects and preheaders

Sender: `CXTHub`, from a no-reply address of `notification.cxthub.io`.

| E-mail | File | Subject | Preheader |
|---|---|---|---|
| A1 Invitation | `invitation` | You are invited to {{a_kind}} on CXTHub | Review the invitation. You join only if you accept. |
| A1 without the inviter | `invitation-no-inviter` | You are invited to {{a_kind}} on CXTHub | Review the invitation. You join only if you accept. |
| B3 Last notice | `deletion-last-notice` | Last notice: a deleted {{kind}} will be deleted for good | On {{date}}. Until then you can restore it. |
| C1 Audit log delivery stopped | `audit-delivery-stopped` | Audit log delivery stopped | Your endpoint failed for a week. No event is lost. |

A subject never holds a name that a person chose. The script checks it.

## Parts

In this order. An e-mail leaves out what it does not need.

| Part | What it is | When |
|---|---|---|
| preheader | the line an inbox shows after the subject; hidden in the e-mail | always |
| logo | the mark; its alt text is the wordmark | always |
| `heading` | the one `h1`, under a strong rule | always, unless the date leads |
| `heading-date` | the same `h1` with a date in display size as its first line | B3 only: when the date is the message |
| `paragraph` | one to three | always |
| `facts`, `fact` | label at the left, value at the right, a hairline under each | two or more values |
| `fact-mono` | the same, the value in the mono stack | a value a machine printed |
| `button` | one action, and its full address below | when there is something to do |
| `note` | what to do if this was not expected, or how to go on | when there is one |
| `link` | a link inside a note | a second action; never a second button |
| `why`, `footer` | why the reader gets this, where to write, three links | the footer always; `why` when the text above does not say it |

## Values the server fills in

| Value | Holds | Example |
|---|---|---|
| `{{a_kind}}` | with its article | an organization, an enterprise |
| `{{kind}}` | without it | repository, organization, enterprise |
| `{{role}}` | with a capital | Member, Admin, Owner |
| `{{expires}}`, `{{stopped}}` | date and time | December 29, 2026, 4:43 PM UTC |
| `{{date}}`, `{{deleted}}` | a date: the last day, the day of the deletion | December 17, 2027 |
| `{{space}}`, `{{name}}`, `{{enterprise}}`, `{{inviter}}` | a name a person chose | Acme Labs, acme-labs/checkout, alex |
| `{{host}}`, `{{error}}` | as the machine wrote it | logs.example.com, http_503 |
| `{{email}}`, `{{contact}}` | an e-mail address; in the samples it is written with "at" | |
| `{{id}}`, `{{slug}}` | a part of an address, percent-encoded | acme-group |

Escape every value for HTML (`&`, `<`, `>`, `"`) and take out line breaks. The `.txt` takes
the values as they are, without line breaks.

## Colors

The hex values are written out, because e-mail programs drop custom properties.
`scripts/emails.mjs --check` compares them with `tokens/tokens.css`.

| Token | Light | Dark | Used for | Contrast, light and dark |
|---|---|---|---|---|
| `--color-paper` | `#F8F8F6` | `#2F2F2F` | the ground; the words on the button | on the button 12.59 and 12.59 |
| `--color-ink` | `#2F2F2F` | `#F8F8F6` | text, the strong rule, the button | on the ground 12.59 and 12.59 |
| `--color-ink-soft` | `#494948` | `#CECECC` | labels, the written-out address, the footer | on the ground 8.48 and 8.50 |
| `--color-ink-muted` | `#696969` | `#A5A5A3` | the button's edge | on the ground 5.16 and 5.43 |
| `--color-hairline` | `#DDDDDC` | `#494948` | rules between facts and above the footer | decorative |

**Three kinds of dark.** A program that follows `prefers-color-scheme` gets the dark column.
One that does nothing shows the light column. One that inverts by force changes the light
column in its own way:

- it turns everything around: the button becomes light with dark words;
- it darkens only what is light: the button stays dark on a dark ground. Its gray edge, at
  3.2 to 1, keeps its shape. That is why the edge is not ink, as it is on a page.

The logo works on any ground: the mark in ink over a soft-white disc a little wider than
the mark. On light the disc does not show; on dark it is a thin ring, and the dog is white.

## Sizes

| Token | Value | Used for |
|---|---|---|
| `--font-size-40` | `40px` | the date that leads; 60px line height |
| `--letter-spacing-display-small` | `-1.2px` | the same |
| `--font-size-24` | `24px` | the heading, bold; 36px line height |
| `--letter-spacing-title` | `-0.6px` | the same |
| `--font-size-18` | `18px` | the logo's alt text |
| `--font-size-16` | `16px` | paragraphs and the button |
| `--line-height-16` | `24px` | the same |
| `--font-size-14` | `14px` | facts, the address, the note, the footer |
| `--line-height-14-read` | `22px` | the same |
| `--border-width-strong` | `2px` | the rule under the logo |
| `--border-width-hairline` | `1px` | every other rule, the button's edge |
| `--space-2` | `8px` | a fact, above and below; between the lines of the footer |
| `--space-3` | `12px` | the button, above and below |
| `--space-4` | `16px` | between paragraphs; the button's sides; the sides on a phone |
| `--space-5` | `20px` | from the strong rule to the heading |
| `--space-6` | `24px` | around the facts and before the note |
| `--space-7` | `32px` | the sides; before the button |
| `--space-8` | `40px` | the logo's height; above it; before the footer |
| `--space-9` | `48px` | below the footer |

**Missing in the tokens:** the line heights of the heading (36px) and of the leading date
(60px). An e-mail must hold Korean later, so every line is at least 1.5 times its size; the
pages set these two sizes tighter. The width, 600px, is the phone breakpoint, which is not
a custom property either.

Type: `Arimo, Arial, Helvetica, sans-serif` and `'Roboto Mono', Menlo, Consolas, monospace`.
No web font.

## Rules of the markup

- Nested tables with `role="presentation"`; the facts are a real table with row headers.
  600px wide at most, fluid below, at the left of the window.
- Every style is inline. Two `<style>` blocks in the head hold only the phone width and
  `prefers-color-scheme`. Without them the e-mail still looks right.
- One more `<style>` stands in a comment only classic Outlook reads. It names Arial, because
  that program falls back to a serif when it does not have the first font of a stack.
- The logo's picture is 120px wide, with the mark at its left and nothing beside it, so that
  the alt text has room when images are off.
- A long name or address wraps; tables have a fixed layout.
- No script, form, inline SVG, background image, tracking pixel or click tracking.
- Under 60 KB each; the largest is about 9 KB.

## Checked, and not

Checked in Chromium at 320, 375, 600 and 1200px, light and dark, with and without the
`<style>` blocks, with 80-character names without a space and with Korean values. Images
off and forced inversion are simulated there.

Not checked in a real program. Before the first e-mail goes out, send each template to
Gmail (web, Android, iOS), Apple Mail, Outlook (new and classic) and Naver Mail.
