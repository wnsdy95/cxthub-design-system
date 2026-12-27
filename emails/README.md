# CXTHub's e-mails

One frame, and every e-mail built from it. An e-mail looks like a page of CXTHub: soft
white, the logo's black, square corners, hairlines, everything at the left.

All seventeen e-mails are here, in 28 templates: A1, B2 and F2 have two versions, C2 has
three, B1 has four, and E1 has one for each number of changes.

| Where | What |
|---|---|
| `layout.html` | the frame, and below it each part once |
| `emails.json` | the words of every e-mail and its sample values |
| `templates/` | what the server sends: an `.html` and a `.txt` for each e-mail, with `{{name}}` where a value goes |
| `samples/` | the same with invented values, to look at |
| `screenshots/` | each sample at 600px and 375px, light and dark |
| `logo.png` | the logo, served at `https://cxthub.io/email-logo.png`; every template points there |

`templates/` and `samples/` are written by `node scripts/emails.mjs`. Change the look in
`layout.html` and the words in `emails.json`, never the results.

## Every e-mail and every value

Sender: `CXTHub`, from a no-reply address of `notification.cxthub.io`. Both tables are
written by the script, from `emails.json`.

<!-- tables: written by scripts/emails.mjs -->
| E-mail | File | Subject | Preheader | Values, each with an example |
|---|---|---|---|---|
| A1 Invitation | `invitation` | You are invited to {{a_kind}} on CXTHub | Review the invitation. You join only if you accept. | `{{a_kind}}` an organization<br>`{{space}}` Acme Labs<br>`{{inviter}}` alex<br>`{{role}}` Member<br>`{{email}}` mina at example.com<br>`{{expires}}` December 29, 2026, 4:43 PM UTC<br>`{{id}}` 7c1e5f0a9b3d4e28<br>`{{contact}}` legal at example.com |
| A1 Invitation, without the inviter | `invitation-no-inviter` | You are invited to {{a_kind}} on CXTHub | Review the invitation. You join only if you accept. | `{{a_kind}}` an enterprise<br>`{{space}}` Acme Group<br>`{{role}}` Admin<br>`{{email}}` mina at example.com<br>`{{expires}}` December 29, 2026, 4:43 PM UTC<br>`{{id}}` 7c1e5f0a9b3d4e28<br>`{{contact}}` legal at example.com |
| A2 Setting change request | `setting-change-request` | Someone asked you to change a setting on CXTHub | Nothing changes unless you change it. | `{{requester}}` mina<br>`{{kind}}` repository<br>`{{target}}` acme-labs/checkout<br>`{{setting}}` Visibility<br>`{{value}}` private<br>`{{asked}}` December 22, 2026, 4:43 PM UTC<br>`{{id}}` scr_4f1c8e2a7b9d3065<br>`{{contact}}` legal at example.com |
| A3 Added by a GitHub team | `github-team-joined` | You are now a member of an organization | You can leave it if you do not want this. | `{{organization}}` Acme Labs<br>`{{team}}` Checkout<br>`{{id}}` org_5d2f8a1c7e9b4036<br>`{{contact}}` legal at example.com |
| B1 Deleted | `deletion-deleted` | {{a_kind_capital}} was deleted on CXTHub | You can still restore it. | `{{a_kind_capital}}` A repository<br>`{{name}}` acme-labs/checkout<br>`{{kind}}` repository<br>`{{deleted}}` December 17, 2026<br>`{{from}}` March 17, 2027<br>`{{date}}` December 17, 2027<br>`{{contact}}` legal at example.com |
| B1 Deleted, with a paid plan inside it | `deletion-deleted-inner` | {{a_kind_capital}} was deleted on CXTHub | You can still restore it. | `{{a_kind_capital}}` An organization<br>`{{name}}` Acme Labs<br>`{{kind}}` organization<br>`{{inner}}` repository<br>`{{deleted}}` December 17, 2026<br>`{{from}}` March 17, 2027<br>`{{date}}` December 17, 2027<br>`{{contact}}` legal at example.com |
| B1 Deleted, with a paid plan | `deletion-deleted-paid` | {{a_kind_capital}} was deleted on CXTHub | You can still restore it. | `{{a_kind_capital}}` A repository<br>`{{name}}` acme-labs/checkout<br>`{{kind}}` repository<br>`{{plan}}` Basic<br>`{{paid_until}}` January 14, 2027, 4:43 PM UTC<br>`{{deleted}}` December 17, 2026<br>`{{from}}` March 17, 2027<br>`{{date}}` December 17, 2027<br>`{{contact}}` legal at example.com |
| B1 Deleted, with a paid plan of its own and one inside it | `deletion-deleted-paid-inner` | {{a_kind_capital}} was deleted on CXTHub | You can still restore it. | `{{a_kind_capital}}` An organization<br>`{{name}}` Acme Labs<br>`{{kind}}` organization<br>`{{plan}}` Pro<br>`{{paid_until}}` January 14, 2027, 4:43 PM UTC<br>`{{inner}}` repository<br>`{{deleted}}` December 17, 2026<br>`{{from}}` March 17, 2027<br>`{{date}}` December 17, 2027<br>`{{contact}}` legal at example.com |
| B2 Three months are over, organization or enterprise | `deletion-decide` | You can now decide about a deleted {{kind}} | Restore it, or delete it for good. | `{{kind}}` organization<br>`{{name}}` Acme Labs<br>`{{date}}` December 17, 2027<br>`{{contact}}` legal at example.com |
| B2 Three months are over, repository | `deletion-decide-repository` | You can now decide about a deleted {{kind}} | Restore it, or delete it for good. | `{{kind}}` repository<br>`{{name}}` acme-labs/checkout<br>`{{date}}` December 17, 2027<br>`{{contact}}` legal at example.com |
| B3 Last notice | `deletion-last-notice` | Last notice: a deleted {{kind}} will be deleted for good | You can restore it until {{until}}. | `{{kind}}` repository<br>`{{until}}` December 17, 2027, 4:43 PM UTC<br>`{{date}}` December 17, 2027<br>`{{name}}` acme-labs/checkout<br>`{{deleted}}` December 17, 2026<br>`{{contact}}` legal at example.com |
| B4 Deleted for good | `deletion-final` | {{a_kind_capital}} was deleted for good | It cannot be restored. | `{{a_kind_capital}}` A repository<br>`{{name}}` acme-labs/checkout<br>`{{kind}}` repository<br>`{{reason}}` an owner asked for it<br>`{{contact}}` legal at example.com |
| C1 Audit log delivery stopped | `audit-delivery-stopped` | Audit log delivery stopped | Your endpoint failed for a week. No event is lost. | `{{enterprise}}` Acme Group<br>`{{host}}` logs.example.com<br>`{{error}}` http_503<br>`{{stopped}}` December 22, 2026, 4:43 PM UTC<br>`{{slug}}` acme-group<br>`{{contact}}` legal at example.com |
| C2 Many people lost access | `access-lost` | People lost access in your enterprise | An enterprise owner can give it back within 30 days. | `{{count}}` 24<br>`{{enterprise}}` Acme Group<br>`{{group}}` platform-engineers<br>`{{started}}` December 22, 2026, 4:43 PM UTC<br>`{{change}}` idgchg_5b0e7a91c4d2f638<br>`{{slug}}` acme-group<br>`{{contact}}` legal at example.com |
| C2 Many people lost access, through a GitHub team | `access-lost-github` | People lost access in your enterprise | An enterprise owner can give it back within 30 days. | `{{count}}` 24<br>`{{enterprise}}` Acme Group<br>`{{team}}` Platform<br>`{{started}}` December 22, 2026, 4:43 PM UTC<br>`{{change}}` idgchg_5b0e7a91c4d2f638<br>`{{slug}}` acme-group<br>`{{contact}}` legal at example.com |
| C2 Many people lost access, through a GitHub team that could not be read | `access-lost-github-unreadable` | People lost access in your enterprise | We could not read their GitHub team for seven days. | `{{count}}` 24<br>`{{enterprise}}` Acme Group<br>`{{team}}` Platform<br>`{{comeback}}` It comes back when we can read the teams again, ... (107 characters)<br>`{{started}}` December 22, 2026, 4:43 PM UTC<br>`{{change}}` idgchg_5b0e7a91c4d2f638<br>`{{slug}}` acme-group<br>`{{contact}}` legal at example.com |
| C3 GitHub teams cannot be read | `github-teams-unreadable` | GitHub teams cannot be read | Nobody has lost access yet. | `{{organization}}` Acme Labs<br>`{{reason}}` The CXTHub App is suspended on GitHub. Unsuspend it there.<br>`{{ends}}` December 29, 2026, 4:43 PM UTC<br>`{{comeback}}` It comes back when we can read the teams again, ... (107 characters)<br>`{{enterprise}}` Acme Group<br>`{{since}}` December 22, 2026, 4:43 PM UTC<br>`{{slug}}` acme-group<br>`{{contact}}` legal at example.com |
| D1 Confirm your address | `confirm-email` | Confirm your e-mail address | One step left to open your CXTHub account. | `{{email}}` mina at example.com<br>`{{link}}` https://cxthub.io/auth/action?mode=verifyEmail&l... (328 characters)<br>`{{contact}}` legal at example.com |
| D2 Confirm another address | `confirm-new-email` | Confirm your new e-mail address | Your account uses it only after you confirm. | `{{new_email}}` mina at mail.example.com<br>`{{link}}` https://cxthub.io/auth/action?mode=verifyAndChan... (337 characters)<br>`{{contact}}` legal at example.com |
| D3 Reset your password | `reset-password` | Reset your CXTHub password | Choose a new password with this link. | `{{email}}` mina at example.com<br>`{{link}}` https://cxthub.io/auth/action?mode=resetPassword... (330 characters)<br>`{{contact}}` legal at example.com |
| D4 Your address was changed | `email-changed` | Your CXTHub e-mail address was changed | If this was not you, undo it now. | `{{new_email}}` mina at mail.example.com<br>`{{link}}` https://cxthub.io/auth/action?mode=recoverEmail&... (329 characters)<br>`{{contact}}` legal at example.com |
| E1 General notice | `notice-1` to `notice-4`, by the number of changes | {{title}} | {{preheader}} | `{{title}}` Our terms change on January 1, 2027<br>`{{preheader}}` What changes, and from when.<br>`{{intro}}` We changed our terms of service. Until January 1, 2027 the current terms apply.<br>`{{change_1}}` Article 3 now says how early we announce a change.<br>`{{change_2}}` Article 6 now names the currency of every price.<br>`{{change_3}}` Articles 4 and 5 are in simpler words. They mean the same.<br>`{{change_4}}` Refunds have a policy of their own, linked from the terms.<br>`{{date_label}}` Takes effect<br>`{{date}}` January 1, 2027<br>`{{action}}` Read the new terms<br>`{{link}}` https://cxthub.io/legal/terms<br>`{{contact}}` legal at example.com |
| F1 Payments continue | `payments-continue` | Payments continue for a restored {{kind}} | The next payment is on {{next_payment}}. | `{{kind}}` repository<br>`{{next_payment}}` January 14, 2027<br>`{{name}}` acme-labs/checkout<br>`{{plan}}` Basic<br>`{{restored}}` December 22, 2026<br>`{{link}}` https://cxthub.io/settings/billing<br>`{{contact}}` legal at example.com |
| F2 Payments stopped | `payments-stopped` | Payments stopped for a restored {{kind}} | Nothing more will be charged. | `{{kind}}` repository<br>`{{name}}` acme-labs/checkout<br>`{{paid_until}}` January 14, 2027<br>`{{plan}}` Basic<br>`{{restored}}` December 22, 2026<br>`{{contact}}` legal at example.com |
| F2 Payments stopped, the reader has no access any more | `payments-stopped-no-access` | Payments stopped for a restored {{kind}} | Nothing more will be charged. | `{{kind}}` repository<br>`{{name}}` acme-labs/checkout<br>`{{paid_until}}` January 14, 2027<br>`{{plan}}` Basic<br>`{{restored}}` December 22, 2026<br>`{{contact}}` legal at example.com |

| Value | What it holds | When it is missing |
|---|---|---|
| `{{space}}` | the name of the organization or enterprise | Never missing. |
| `{{a_kind}}` | an organization, or an enterprise | Never missing. |
| `{{a_kind_capital}}` | A repository, An organization, or An enterprise | Never missing. |
| `{{kind}}` | repository, organization or enterprise | Never missing. |
| `{{inner}}` | what in it has a paid plan of its own: repository, organization, or "organization or repository" | When nothing in it has one that can still go on, send the file without `-inner`. |
| `{{inviter}}` | the inviter's handle, without the @; never the display name | When the account is gone, send `invitation-no-inviter`. It says "You are invited to ..." and is the same otherwise. |
| `{{role}}` | Member, Admin or Owner, with a capital | Never missing. |
| `{{email}}` | the address the account or the invitation is for | Never missing. |
| `{{expires}}` | date and time | Never missing. |
| `{{id}}` | the id in the address, percent-encoded | Never missing. |
| `{{requester}}` | the handle of who asked, without the @; never the display name | Never missing. |
| `{{target}}` | the organization's handle, or owner/repository | Never missing. |
| `{{setting}}` | the setting in the words of the settings page (table below) | For a setting without words, write its key. |
| `{{value}}` | the asked value as it is stored | Never missing. |
| `{{asked}}` | date and time | Never missing. |
| `{{organization}}` | the organization's name | Never missing. |
| `{{team}}` | the GitHub team's name, as GitHub shows it | For a team without a name, write its address part. |
| `{{name}}` | the name of what was deleted or restored; a repository as owner/repository | Never missing. |
| `{{deleted}}` | the day of the deletion | Never missing. |
| `{{from}}` | the first day it can be deleted for good | Never missing. |
| `{{date}}` | the day it is deleted for good by itself; in E1 the day the notice is about | Never missing. |
| `{{reason}}` | in B4 one of the four texts below, in C3 one of the five | Never missing. |
| `{{until}}` | `{{date}}` with its hour: date and time | Never missing. |
| `{{paid_until}}` | the end of the period already paid for: in B1 date and time, and a restore before it brings the plan back; in F2 the day, and the plan ends on it | In B1, when a restore cannot let the plan go on, send the file without `-paid`. It has neither this row nor the paragraph about the plan, and is the same otherwise. In F2 never missing. |
| `{{plan}}` | Basic, Pro or Enterprise | In B1 as for `{{paid_until}}`. In F1 and F2 never missing. |
| `{{restored}}` | the day it was restored | Never missing. |
| `{{next_payment}}` | the day of the next payment | Never missing: it is in the preheader too. |
| `{{enterprise}}` | the enterprise's name | Never missing. |
| `{{host}}` | the endpoint's host | Never missing. |
| `{{error}}` | the last error's class | Write "unknown", as the server does today. The row stays. |
| `{{stopped}}` | date and time | Never missing. |
| `{{slug}}` | the enterprise's part of an address, percent-encoded | Never missing. |
| `{{count}}` | a number of 20 or more | Never missing. |
| `{{group}}` | the group's name at the identity provider | Never missing. |
| `{{started}}` | date and time | Never missing. |
| `{{change}}` | the change's id | Never missing. |
| `{{since}}` | date and time of the first read that failed | Never missing. |
| `{{ends}}` | date and time, seven days after that | Never missing. |
| `{{comeback}}` | one of the two texts below | Never missing. |
| `{{link}}` | a whole address, https://cxthub.io/..., often 300 characters or longer in D | Never missing: these e-mails always have a page to open. |
| `{{new_email}}` | the address the account uses from now on, or after the reader confirms | Never missing. |
| `{{title}}` | the notice in one line; it is the subject and the heading, and we write it | Never missing. |
| `{{preheader}}` | one sentence that goes on from the subject | Never missing. |
| `{{intro}}` | one short paragraph | Never missing. |
| `{{change_1}}` | one change, one sentence | Never missing. |
| `{{change_2}}` | the second change | With one change send `notice-1`: the list has one item. |
| `{{change_3}}` | the third change | With two changes send `notice-2`. |
| `{{change_4}}` | the fourth change | With three changes send `notice-3`. More than four do not fit: name the most important and link to the rest. |
| `{{date_label}}` | "Takes effect", or "Starts" for planned maintenance | Never missing. |
| `{{action}}` | the button's words; they make sense alone | Never missing. |
| `{{contact}}` | the contact address in our terms | Never missing. |
<!-- /tables -->

A subject never holds a name that a person chose. The script checks it.

**No template has a condition.** Where an e-mail can look different, there is a file for each
case, and the server picks one:

- A1: `invitation`, or `invitation-no-inviter` when the inviter's account is gone;
- B1: `deletion-deleted-paid` when its own paid plan can still come back, or `deletion-deleted`;
  the same name with `-inner` at its end when something inside it has such a plan;
- B2: `deletion-decide-repository` for a repository, with the sentence about storage;
  `deletion-decide` for an organization or an enterprise;
- C2: `access-lost` when a group of the identity provider gave the access; `access-lost-github`
  when a GitHub team gave it and somebody changed something on GitHub;
  `access-lost-github-unreadable` when that team could not be read for seven days;
- E1: `notice-1` to `notice-4`, by the number of changes;
- after a restore, to the person who pays: `payments-continue` (F1) when the payments go on, or
  `payments-stopped` (F2) when they do not. When they do not because that person has no access
  any more, send `payments-stopped-no-access`: it says so. `payments-stopped` gives no reason,
  because it is sent in more than one case. Neither has a button: only an owner can subscribe
  again, and the reader has nothing to do.

**No value is escaped in a template.** The server does it:

- in the `.html`, escape every value for HTML (`&`, `<`, `>`, `"`), also inside an address,
  and take out line breaks. The text around a value is escaped already;
- in the `.txt` and in the subject, take the values as they are, without line breaks;
- `{{id}}` and `{{slug}}` are parts of an address: percent-encode them first. `{{link}}` is a
  whole address: only escape it.

**People are named by their handle**, `@alex`, never by the display name. That one is free
text, so a stranger could call themselves "CXTHub Support". The templates write the `@`.

**Dates.** "December 29, 2026"; with a time, "December 29, 2026, 4:43 PM UTC". The server
works out every day in the deletion e-mails and fills it in. No text says "one year",
because the last day can be later than that. A limit until which somebody can still restore has its
time: `{{until}}`, and `{{paid_until}}` in B1. A day by which nobody has to act is the day alone.

**`{{reason}}`** in B4 is one of these:

| Why | Text |
|---|---|
| an owner decided it | an owner asked for it |
| the operator did it after an online meeting | an owner asked us for it in an online meeting |
| the last day passed | nobody decided about it in time |
| the organization or enterprise it was in is gone | what it belonged to was deleted for good |

**`{{reason}}`** in C3 is one of these. It says what is wrong and what helps:

| Why | Text |
|---|---|
| no connection any more, or to another GitHub organization | The connection to the GitHub organization was ended or changed. Connect it again. |
| the app is suspended | The CXTHub App is suspended on GitHub. Unsuspend it there. |
| the app or the GitHub organization is gone | The CXTHub App is no longer installed on GitHub, or the GitHub organization is gone. Install it again and connect. |
| a permission is missing | GitHub refuses to show the teams. Give the CXTHub App the permission to read members. |
| no answer for more than a day | GitHub has not answered us for more than a day. We keep trying. |

**`{{comeback}}`** in C3, and in C2 for a team that could not be read, is one of these:

| When | Text |
|---|---|
| usually | It comes back when we can read the teams again, and an enterprise owner can undo the change within 30 days. |
| the identity provider names the members (SCIM is on) | When we can read the teams again, it comes back by itself only for the people your identity provider has named. An enterprise owner can undo the change within 30 days, which brings back the others too. |

**`{{setting}}`** in A2 has the words of the settings page:

| Of | Key | Text |
|---|---|---|
| repository | `visibility` | Visibility |
| repository | `public_role` | Default non-member role |
| repository | `secrets_policy` | .cxtsecrets settings |
| repository | `settings_policy` | Team settings (.claude/.agents/.codex) upload |
| repository | `gh_visibility_sync` | Sync with GitHub repo visibility |
| organization | `repository_creation` | Who can create repositories |
| organization | `default_repository_visibility` | Default visibility |
| organization | `allow_public_repositories` | Allow public repositories |
| organization | `default_repository_role` | Base repository permission |

In the samples an e-mail address is written with "at", because this repository holds none.

## Parts

In this order. An e-mail leaves out what it does not need.

| Part | What it is | When |
|---|---|---|
| preheader | the line an inbox shows after the subject; hidden in the e-mail | always |
| logo | the mark; its alt text is the wordmark | always |
| `heading` | the one `h1`, under a strong rule | always, unless the date leads |
| `heading-date` | the same `h1` with a date in display size as its first line | B3 only: when the date is the message |
| `paragraph` | one to three | always |
| `list`, `item` | one to four sentences with a square at the left | E1 only: what changes |
| `facts`, `fact` | label at the left, value at the right, a hairline under each | two or more values; in E1 the one date |
| `fact-mono` | the same, the value in the mono stack | a value a machine printed |
| `button` | one action, and its full address below | when there is something to do; B4 has none |
| `note` | what to do if this was not expected, or how to go on | when there is one |
| `link` | a link in the note, or the whole note | a second action; never a second button |
| `why`, `footer` | why the reader gets this, where to write, three links | the footer always; `why` when the text above does not say it |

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
| `--space-2` | `8px` | a fact, above and below; under an item of the list; between the lines of the footer |
| `--space-3` | `12px` | the button, above and below |
| `--space-4` | `16px` | between paragraphs; the button's sides; the sides on a phone |
| `--space-5` | `20px` | from the strong rule to the heading; the list's indent |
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
- Under 60 KB each; the largest is about 11 KB.

## Checked, and not

Checked in Chromium at 320, 375, 600 and 1200px, light and dark, with and without the
`<style>` blocks, with 80-character names without a space, with Korean values and with
addresses of more than 300 characters. Images off and forced inversion are simulated there.

Not checked in a real program. Before the first e-mail goes out, send each template to
Gmail (web, Android, iOS), Apple Mail, Outlook (new and classic) and Naver Mail.
