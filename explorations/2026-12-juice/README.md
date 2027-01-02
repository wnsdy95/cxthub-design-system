# Three directions made with Juice (December 2026)

Three more directions for CXTHub, one per style the owner chose. Juice designed
each landing page and each app page; the pricing and billing pages are built
from each direction's own system, written down below. Each app page and each
landing page shows the commit and pull request graph (see "The commit graph"). The three hand-made
directions (Core, Greenbar, Duet) in `../2026-12-directions/` are unchanged, and
their words, sample data and states are the content of these pages too.

**Swiss was chosen.** Its four pages have since been edited by hand to fit
the product and the web UI audit; see "Swiss, chosen". The sections on the
three directions, the logo, the graph and the app calls describe the pages as
Juice made them. Editorial and Technical are unchanged and stay as a record.

| Folder | Style | Pages |
|---|---|---|
| `swiss/` | Swiss typographic minimalism (type and grid only) | [landing](swiss/landing.html), [pricing](swiss/pricing.html), [billing](swiss/billing.html), [app](swiss/app.html), and the rules page [graph](swiss/graph.html); since v2 also [views](swiss/views.html), [session](swiss/session.html), [repository](swiss/repository.html), [account](swiss/account.html), [profile](swiss/profile.html), [organization](swiss/organization.html), [entry](swiss/entry.html), [legal](swiss/legal.html), [guide](swiss/guide.html), [notfound](swiss/notfound.html) |
| `editorial/` | Editorial design (magazine, newspaper) | [landing](editorial/landing.html), [pricing](editorial/pricing.html), [billing](editorial/billing.html), [app](editorial/app.html) |
| `technical/` | Technical drawing style (grid lines, annotations, monospace type) | [landing](technical/landing.html), [pricing](technical/pricing.html), [billing](technical/billing.html), [app](technical/app.html) |

What each page is:

- `landing.html`: Juice's landing page 1:1, renamed from `index.html`. The fact
  corrections listed at the end, CXTHub's logo (see "The logo") and a few rows
  of the commit graph (see "The commit graph") are the only changes.
- `app.html`: a repository's Sessions tab: the side list, the commit and pull
  request graph, and the selected commit's conversation. One extra Juice call
  per direction made it (see "The app pages"), with the landing page as its
  reference. It is Juice's page with its script taken out (every state is now
  CSS) and with the changes listed under each direction.
- `pricing.html` (public) and `billing.html` (signed in): built by hand from the
  direction's system only, with Core's words, sample data and states. They hold
  no script; every state is CSS (`:has()`, `<details>`, `popover`).

## Side by side

Only what the pages do, as Juice made them.

| | Swiss | Editorial | Technical |
|---|---|---|---|
| Motif | A black slab, then a white sheet cut into cells by 1px black rules | A magazine issue: issue bar, serif headlines, product panels on warm paper, a dark footer with a giant wordmark | A dark drafting sheet: a narrow column with edge lines and cross ticks, and one glowing live row |
| Brand color | None: black and white | Rust `#8c2d19`: kickers, Part tags, the commit marker, the current page's dot | Cyan `#5eb4d0` and its family: tags, primary buttons, the live row, the chosen toggle |
| Type | Arimo 400, Roboto Mono for labels and commands | Newsreader for headlines and prices, Fraunces 700 for titles, Manrope for text, JetBrains Mono for hashes | JetBrains Mono only, 400, 500 and 600 |
| Shape | Square: radius 0, 1px black rules, no shadow, 5px square bullets | Square panels with warm 1px hairlines; 12px chat bubbles and round dots; no shadow | Radius 2px; the cyan glow is the only shadow |
| Density | Sparse: 32px cells, very large type | Roomy: wide margins, 15/23 text | Dense: 12 to 13px monospace, tight rows |
| Primary action | A flat black block that inverts on hover and focus | A black rectangle | An outlined button with cyan text |
| A commit in the conversation | A full-width black bar: subject, hash, "4 files, +118 −4", Open the diff | A rust COMMIT chip on a row ruled in rust | A cyan-washed bar with a cyan edge |
| A masked secret | `{this is deleted by security policy}` in a black box | `{this is deleted by security policy}` in a dark chip, with "Secret value masked before upload (.cxtsecrets)" | An amber chip with a lock: "masked before upload", no value shown |
| App layout | Three columns: the side list, the graph, then the open commit and its conversation as rows with square author marks | Three columns: a sidebar on the panel ground, the graph, then the conversation as chat bubbles (alex right, Claude left) | Three columns: a sidebar, the graph, then the conversation as transcript rows |
| Graph lanes | One ink for every lane; position, hollow nodes and rounded elbows tell them apart | The landing's inks: ink, rust, olive, ochre | The landing's cyan and its status colors: green, amber, violet |
| Graph on a phone | A bar naming the open commit; it opens the graph | A bar naming the open commit; it opens the graph | A bar naming the open commit; it opens a short list of the commits and their branches |
| Plans shown as | A four-cell matrix ruled in black | A four-column price ledger in warm hairlines | A comparison table, plans as columns; it scrolls sideways on a phone |

All three, on every page that shows them, write the agents' names out (Claude
Code, Codex; Claude on a turn) and mark them in the product's colors: Claude Code
orange `#D97757`, Codex indigo `#5E68F0` (`frontend/web/src/toolDisplay.ts` in
cxthub). The mark sits beside the name; the name keeps the page's own ink. No
direction's brand color marks an agent.

## Swiss: `swiss/`

As Juice made it and as first extended. For what changed once Swiss was
chosen, see "Swiss, chosen".

### The system

- **Fonts.** Arimo 400 for everything that is read (700 is loaded, not used).
  Roboto Mono 400 for commands, labels, counts and the copyright line.
- **Type sizes.** Hero 72/76 (43/46 on a phone), letter-spacing −2px. Headings
  and captions 24/28 (22/26 on a phone). Text 14/18 (15/21 on a phone). Mono
  labels 11/16 uppercase, mono text 12/18. Figure labels 10. Three steps that
  jump far apart: 14, 24, 72.
- **Colors and their jobs.** Paper `#fff`: the sheet. Ink `#000`: text, every
  rule, the opening slab, filled buttons, the selected cell. Muted `#777`:
  secondary text. Figure inks `#111`, `#222`, `#333`, `#888`: the line drawings.
  Pale `#e4e4e4`: mono row labels. No accent color.
- **Spacing.** A 32px gutter and cell padding (16px on a phone). 12px from a
  heading to its text, about 28px before a list or a button; bands 32px on top,
  48px below.
- **Radii, borders, shadows.** Radius 0. 1px black rules between cells. No
  shadow. Buttons are flat full-width blocks, at least 35px high, that invert on
  hover and focus. Lists use 5px square bullets.
- **Images.** No photographs. Line drawings in SVG: a terminal sketch, commit
  graphs with rounded elbows and hollow nodes, a quarter-cut disc as Juice's
  mark (now CXTHub's logo).
- **Copy.** Short declarative sentences with full stops, sentence case, a `$ cxt`
  command under a caption.
- **The idea.** A black slab, then a white specification sheet cut into cells by
  1px rules.

### The pages

- **pricing.html.** The landing's slab and navigation carry the headline. Below
  it, the intro, the billing switch (Monthly / Annual, two months free) and the
  launch offer sit in three cells. The four plans are four cells of one ruled
  matrix; Choose Pro is the one black block. "Under every plan" and the four
  questions follow as ruled cells.
- **billing.html.** The signed-in bar is the app page's black bar. Settings is a
  ruled list with Billing filled black. The next payment comes first: $48 at the
  hero size, in a row of ruled cells (For, Paid with, Last receipt). acme-labs
  shows "6 seats × $8 = $48/mo". The seat stepper shows the new price before
  anything is confirmed. The storage bar is drawn in the figure inks. The
  PayPal refusal is a row with a 3px ink edge, the app page's sub-agent row.
  The cancel sheet, the plan change, the in-place comparison for alex's space
  and the PayPal checkout (with the Korea notice) are all there.
- **app.html.** See "The app pages".

### Changes on the Swiss pages Juice made

- Landing: the fact corrections from the first round stay (`$ cxt segments`,
  AGENTS). A band after the proposition band holds the commit graph excerpt
  (see "The commit graph").
- App, set to the landing's palette: the tint `#f6f6f6` → white; `#f3f3f3` →
  `#e4e4e4`. Small text in `#777` (4.48:1) → `#333`, the system's figure ink;
  `#777` stays on drawings only. Fonts were already the landing's.
- App, facts: the mask shows cxt's real text, `{this is deleted by security
  policy}`; Open on GitHub no longer leaves the mock-up and is gone from the
  commit that is not pushed; the wordmark links to the landing page.
- App, agents: orange and indigo marks beside Claude Code and Codex; Claude's
  square author mark is filled orange.
- App, markup: Juice's script is gone. The graph it drew is drawn per row
  instead, in the same ink, weights and elbows; each row is a link named by its
  own text; unmarked rows are no longer faded, because faded text failed AA.

### Gaps

These were the gaps before Swiss was chosen; all are closed now (see "Swiss,
chosen").

- Light only on all four pages; dark mode is not done yet. No theme toggle.
- Text below WCAG AA, on the landing only (Juice's, kept 1:1): muted `#777` on
  white, 4.48:1 (4 texts); pale `#e4e4e4` on white, 1.27:1 (two labels). The
  app page and the graph excerpt pass (lowest 5.92:1). Pricing and billing use
  only pairs that pass, except the disabled stepper sign at its limit (5 or 8
  seats), `#777` on white, 4.48:1; WCAG does not count disabled controls.
- 375 px: nothing runs past the edge. On the landing's phone navigation the
  wordmark shares a row with two links and Security wraps; pricing keeps that
  as it is. The app's repository name ends in an ellipsis on a phone, as Juice
  set it.

## Swiss, chosen

The owner chose Swiss in December 2026. Its four pages were then edited by
hand; there was no new Juice generation, and `editorial/` and `technical/` are
unchanged, kept as a record. The owner asked for Swiss's fonts, look and layout
to stay as they were, so only what the brief named changed:

- the app took Editorial's usability (color with a job, weight, spacing,
  readability) and a new layout (a menu that closes, a centered work area, a
  movable divider);
- every page was fitted to the real product: cxthub at `3f4ea2d`, read only
  (`frontend/web/src`, `en.ts`, `docs/CLI.md`, `docs/ARCHITECTURE.md`,
  `docs/PRICING.md`, `LICENSING.md`);
- the web UI audit of December 20, 2026 was used as a checklist, with the
  earlier analyses in this README.

Everything below that is not in the product is marked **proposal**.

### Since design system v2.5

- **App.** The line between the panes is back for good and the gap is gone. The context
  pane has its left padding again. The list's thumb stands beside the line. The wheel over
  the divider scrolls the pane it is over. A page view (no commits, an error) scrolls over
  the whole width, so its thumb is at the window's edge.
- **Scrollbar and divider.** Drawn again, with a picture of what the pointer gets.
- **Landing.** The headline's box is as wide as its words. It was as wide as the page and
  then stretched, which made the page scroll sideways.
- **Legal.** Both documents have the note with "Read the Korean original". The Korean page
  is not drawn: this repository is in English.
- **Entry.** On a phone the consent text scrolls from edge to edge of the band, with its
  padding inside.

### Since design system v2.4

- **The language menu is gone** from entry, account, organization, app, repository,
  landing, pricing, legal and not found: CXTHub follows the browser's language.
- **Entry cards.** The logo stands alone in its row, which keeps its height. The card that
  checks a connection request had a lower row; it now has the same one, so nothing moves
  when the request appears.
- **Account.** Preferences holds the two switches.
- **Landing.** The footer had a fixed least height, which left an empty field under the last
  list. It is now as high as its content, like the other footers.
- **Account pages**, `swiss/account.html`, `swiss/billing.html` and `swiss/deletions.html`: the
  list of pages is there only beside the page. On a phone the account menu leads to them. All
  three have that menu in the bar, with the open page in bold.
- **Deleted**, `swiss/deletions.html`: a new page of the account area, made of parts that were
  there. Deleting a repository or an organization is a sheet now, without a name to type.
- **Loading**, `swiss/loading.html`: a new page with the pieces of a skeleton and every shape
  beside its content. `swiss/app.html` has the repository page in three states: everything is
  read, only the commits are there, nothing is there yet.
- **Repository, session and views**: the search field is in the bar on every tab. `views.html` had
  it in the side list, where the app has none. `swiss/repository.html` draws the bar of a phone on
  Sessions and on the other tabs.
- **Guide**, `swiss/guide.html`: one page of a guide of many pages. At the left stand the list of all pages
  and the outline of the open one, each with the sign for a list that is longer than its room. The
  screens of the app are drawn as text, with numbers in the line. It also has two terminals and a
  command of two lines with one Copy button.
- **Pricing and billing**, `swiss/pricing.html` and `swiss/billing.html`: the menu of places under a
  plan's button, the prices of a year, and the free trial: its form in a sheet and its states.
- **Billing**, `swiss/billing.html`: the list of plans that a deletion stopped, in its three states,
  with the two sheets it opens. Every sheet that cancels a subscription has the address under its
  title. A button with the focus has the ring and is no longer turned over; so on the landing and
  the pricing page.
- **Limits** in `swiss/organization.html`, `swiss/profile.html`, `swiss/repository.html` and
  `swiss/entry.html` have the hour.
- **Questions**: `swiss/account.html` has the one before the link of a GitHub team is removed, and
  `swiss/organization.html` the list of who stayed behind, with "Decide later".
- **Drop-down**, `swiss/dropdown.html`: a new page with both looks of the component, on
  paper and on the slab, in every state.

### Since design system v2.3

- **App.** The panes, the menu and the views are frames with a box inside that scrolls.
  The script draws a thumb for each, for the page at 960px and below, and for a code block
  in the conversation, which is new. The line between the panes is gone at rest: a gap
  parts them, and the commit's rules begin where its text begins. On hover the list's
  thumb becomes the divider's handle. The divider moves by as much as the pointer does and
  stands on whole pixels; it used to jump by a percent.
- **Scrollbar and divider**, `swiss/scrolling.html`: a new page, without script, with every
  state in both themes.
- **The other pages** have no script, so there the browser's own scrollbar shows. The
  spec's rule holds for cxthub all the same.

### Since design system v2.2

Answers to the open points from building the web app (cxthub pull request 780).

- **Billing.** The seat stepper is two buttons around a number field; the checkout is a
  sheet in place of a fold; "Seats: other states" and "Subscription: other states" are
  drawn under the page. The word CXTHub leaves the bar at 960px and below.
  "Cancel subscription" is ink, no longer red, as SPEC section 6 says.
- **Landing.** Plain prices in the price band, sample commits that are not links, the
  language in the footer. At 1199px and below the two drawings stand side by side under
  the text, so their words stay readable.
- **Pricing.** The "Current plan" state is gone; the language is in the footer.
- **Repository.** Settings in seven sections, GitHub, Team passphrase and Notification
  delivery among them. The table of roles moved to Members. Worktrees, the last upload
  and the table of storage changes are gone. "The bar on a phone" is new.
- **Entry.** The language on every card, "Back" on the sign-in card, a repository's
  invitation that no longer works, the consent band at half the window with a toast
  above it.
- **Profile.** Requests and invitations first, then repositories, then activity. The
  calendar's weekday names stay in place and its edge fades.

### Since design system v2.1

- **Landing.** The drawing over "$ git push" was the app's menu (Repositories, Settings,
  Sign out). It is now a pushed commit with the two parts of sessions behind it, one
  from Claude Code and one from Codex. The hero did not change.
- **Session page.** The segmented control of the app replaces the select.
- **App.** "Show this page" gained "Not signed in": the language and Sign in stand where
  the menus are. The bar lets the search field give way before the repository's name,
  and hides the visibility badge at 600px and below, as cxthub's bar does.
- **Entry.** In the analytics banner Accept is the primary button and comes first.

### Since design system v2

- **Nine more pages** cover the cxthub screens the first five did not: see
  [`components/COVERAGE.md`](../../components/COVERAGE.md). They are built from the
  same system and share `swiss/components.css`. No Juice call, no new look.
- **Tokens only.** The pages hold no raw color, size or duration any more;
  `scripts/layers.mjs` checks it. Paddings between two steps of the 4px scale moved
  to a step, and the breakpoints are the same four everywhere (1199, 960, 800, 600).
- **The graph** follows cxthub at `ae9b270`: a merge is a ring around a dot, a
  squash or rebase merge adds a small mark, dashed (4 3) joins an earlier version or a
  picked commit, dotted (2 3) means that the lane goes on. Where the sections below say
  otherwise, they describe the exploration as it was.

### Tokens: `swiss/swiss.css`

Since design system v1 the values live in `tokens/tokens.css` at the top of this
repository. `swiss.css` imports it and keeps the names below as aliases of the v1
tokens, so the pages keep their layout but take v1's black and white: ink and
the slab are the logo's black `#2F2F2F`, paper is `#F8F8F6`, and the other
neutrals, the status colors, the lanes and the agent marks were derived again
from those two ends (see the main README). The values in this section are the
exploration's own, kept for the record.

One shared file. All four pages, and the rules page `graph.html`, load it
after their own styles, so its tokens win. Every color is a `light-dark()` pair.

- **Theme.** Each page follows `prefers-color-scheme` and has a toggle (Auto,
  Light, Dark) built from three radio buttons, CSS only. Inside a viewer that
  sets `data-theme` on the root, as claude.ai does, Auto follows the viewer
  instead of the system. `#light` or `#dark` at
  the end of an address pins a theme. The logo is drawn twice, one drawing for
  each theme.
- **Neutrals.** Ten steps. Paper and ink stay `#fff` and `#000` (dark: `#000`
  and `#fff`). Muted text is `#767676`, 4.54:1 on white (dark `#9a9a9a`). The
  slab stays black; in dark it is `#1c1c1c`, so it still reads as a slab.
- **Selection.** Signal yellow `#ffd500` with black text, and a pale row tint
  `#fff4b8` (dark `#3a3100`). Swiss's one brand color, used only to mean
  "marked".
- **Lanes.** Eight, given in order: main in ink; then green `#00875a`, petrol
  `#00788f`, olive `#6e7d00`, magenta `#b5006d`, brown `#7a5524`, violet
  `#8338b5`, gray `#6e6e6e` (dark `#2fd48f`, `#38c8e8`, `#c2d23a`, `#ff7fc4`,
  `#d2a86a`, `#cfa0f2`, `#a6a6a6`), each with a version for the inverted row.
  Each is at least 25 degrees of hue from the agents' marks and at least 4.55:1
  against the graph's ground. Swiss red and blue were tried first and dropped:
  red sits next to Claude's orange `#d97757`, blue next to Codex's indigo
  `#5e68f0`.
- **Graph.** Line width, the two dash patterns, node sizes, lane width, row
  heights and the graph column's minimum width, as `--graph-*` tokens, with the
  `.cg-*` classes that draw them. The rules and one specimen sheet are in
  `swiss/graph.html`; see "The commit graph: tokens and rules".
- **Segment switcher.** The `.segsw-*` component: the row, its states and its
  phone form. See "Segments at a commit".
- **Status.** info, ok, warn, bad; each has a text, a background and an edge
  value.
- **The rest.** Agent colors, a focus token (2px, ink; white in dark), a scrim,
  the two font stacks (Arimo, Roboto Mono, unchanged), and scales for type,
  space (4px steps), layers, durations and easings.
- **Measured.** `swiss/contrast.json` listed the 65 pairs the pages used; v1
  replaced it with `tokens/contrast.json`.
  `node scripts/contrast.mjs` reports 130 measured (light and dark), 0 failed.
  The lowest is Claude's orange as a mark, 3.12:1 against paper (needs 3).
  Left out on purpose: the yellow fill of a highlighted graph node against the
  pale row, 1.28:1. The node keeps its lane edge (at least 4.09:1 on that row),
  gets a 1px ink ring, and the row says "same segment", so the fill only adds to
  what is already there.

### What the app took from Editorial

| Rule | Swiss as Juice made it | Editorial | Swiss now |
|---|---|---|---|
| Color: lanes | One ink for every lane | Four inks (ink, rust, olive, ochre) | main in ink; retry-queue green, retry-backoff petrol, webhook-signatures olive. Lanes keep their positions and node shapes, and every branch is named in words. |
| Color: statuses | Ink only | Rust edges | "not on the remote" is a warn chip with a dashed edge; "only you" an info chip; "merged" stays an ink outline. On billing: Active in ok, the PayPal refusal in bad, seats short in warn. The words are always there. |
| Color: the selected branch or pull request | A black fill, the same as the selected commit | A rust marker | A yellow fill on the item in the side list; its commits get the pale yellow row and a 3px ink edge; a line above the graph says it in words ("Marked: Branch: retry-queue"). The compare base uses the same yellow. |
| Color: links | Ink, underlined | Ink, underlined | No change: both are ink. A link color would be a fourth hue next to the lanes and the agents. |
| Weight | 400 for everything (700 loaded, not used) | 700 for subjects, titles and the chosen tab | 700 for commit subjects, branch names, section labels, the current tab or menu item, and the selected item. Everything else stays 400, buttons included. |
| Spacing | Commit rows about 85px; tags 10px | Rows about 94px; roomy panels | Rows about 98px (15px top and bottom padding); tags 11px; billing's side menu items 10/12px padding at 13px. |
| Readability | Conversation and commit details at 14px, lines of about 92 characters | 13/19px in bubbles, lines of about 61 characters | Swiss's 14px kept, line height 21 to 22px, lines capped at 68 characters. |
| The selected commit | Inverted black row | A ruled rust row | Swiss's inverted row kept. |

Hover was a tint at first; it put muted text under 4.5:1, so a hovered row now
underlines its subject instead, and a hovered card gets a 2px edge.

### Layout of the app

- **Menu.** "Browse" in the top bar opens and closes the side list at every
  width. It is a `button` with `aria-expanded` and `aria-controls`. Closed, the
  list takes no space and the work area moves left. Below 1200px it is a drawer
  over a scrim, closed at first, and it closes on Escape (focus goes back to the
  button) and on a tap outside.
- **Work area.** The graph and the open commit share at most 1440px, centered in
  the space right of the menu; wider screens leave the rest empty. Measured at
  1920: menu open, the work area starts at 370 and is 1440 wide; closed, it
  starts at 240 and is 1440 wide. Checked at 1440, 1920 and 2560.
- **Divider.** `role="separator"`, `aria-orientation="vertical"`, with
  `aria-valuenow`, `aria-valuemin` and `aria-valuemax` (the graph's share, in
  percent). Its hit area is 13px wide with a `col-resize` cursor. Arrow keys move
  it in steps of 2 (10 with Shift); Home and End go to the limits; Enter or a
  double-click resets it to 47. Each pane keeps a minimum width, so the limits
  narrow when the menu is open.
- **Remembered.** The menu state and the divider ratio are kept in
  `localStorage`, inside `try`/`catch`; without storage the page still works.
- **Without the script.** Both panes show at the default ratio and the menu is
  open. The script is about 80 lines, inline, with no library.
- **On a phone.** Below 960px there is no split. The page shows the commits;
  tapping one opens it full screen with "← Back to commits" at the top. The
  address keeps the commit, so the browser's Back works too. (Before, the
  commits folded into a bar above the open commit; the segments brief replaced
  that.)

### The app against the product

| App element | Real feature (cxthub) | What changed |
|---|---|---|
| Top bar: Browse, logo, `acme-labs / checkout-service`, Public | Browse, the logo as Home, the breadcrumb, the Public or Private badge | Juice's wordmark row became these. The owner name hides on a phone. |
| Search field | Search lives in the Sessions view, same placeholder | Left in the top bar: **proposal**. |
| Create new (+) and the profile menu | The same two menus | Added, with the product's items (New repository, organization, enterprise; @alex, My profile, My organizations, My enterprises, GitHub connections, Billing, Account settings, Sign out). |
| Theme toggle | The product has no dark theme | **Proposal**, on every page (this repository requires a dark theme). |
| Tabs: Sessions, Code repositories 1, Members 4, Settings | The same four tabs | Juice's tab names replaced. |
| Side list: All sessions, Waiting, On Hold (only you), Worktrees, Branches, Pull requests, Archived sessions, Setup address with Copy | The same list, labelled "Worktrees and branches" | Real items and order. Branch SHAs removed; a pull request shows a state only when it is not open (merged). The line under On Hold, "Only you see these. They open to the team when you push.", is a **proposal** (the audit calls On Hold jargon). |
| Graph header: Commits 12, GitHub read at, Refresh | The same | Kept. |
| Graph marks: a node shape for each kind (circle; a diamond for a merge commit; a square squash mark; a triangle for the newest commit of an open branch; a dashed circle for a commit not pushed yet), solid lines, a "Squash-merged #40" chip | A hollow dashed node for a commit not on the remote, a dashed line where a squash merge joins, a dotted stub where history goes on | The squash join and the stub are now solid: a squash merge is drawn as a merge, and dotted is kept for links that are not a Git parent. Shapes, chip and lanes come from the graph tokens. The product's own lane colors (one of them a purple close to Codex) are not used. cxthub decides the merge behavior itself; nothing is folded. |
| Commit row | Subject, short SHA, time as MM-DD HH:MM, a branch tag on branch heads only, #N only on the commit a pull request was merged as, the session line ("Claude Code on a computer", "1 segment"; "Codex", "2 sessions via #40"; "No session", "pushed without cxt"), "Merged pull request" | Turn counts and "part 2 of 3" became segments; the day became MM-DD HH:MM; extra pull request tags removed. The author's name in the row is a **proposal**: the product shows it only on the open commit. |
| Committed, not pushed yet | On Hold, "not on the remote" | Shown above the commits GitHub holds, as the product does. |
| Show older commits | The same | Kept. |
| Compare: Set as compare base, the base tag, the compare bar, Clear compare base | The same | Kept; the base is marked in yellow. |
| Open commit: subject, SHA, author and time, branch, pull request | The same line | "Open on GitHub" removed: the product has it on pull request pages only. |
| Fork from this commit | A disclosure with `cxt segments fork --at <sha> --branch <name>` and `cxt segments fork <tool> <id> --at <sha>` | Juice's single button became the real disclosure. |
| Segments at this commit (N): one row per segment with the provider mark, the session title, the computer ("alex's computer 2"), "Segment 2 of 3", "copy of 5b0e1d7a93", the commands, the start and end times, and badges (the member it belongs to, sub-session, no conversation) | The segment cards of the open commit: the same fields, with the rule as the title of "Segment {no} of {total}" | The cards became rows of a switcher in the context pane: **proposal** for the form; every field is kept. The draft's "Claude Code on a computer &middot; Segment 2 of 3" line moved into the row. |
| The selected segment: Session (its id, a link), started, records &middot; commands &middot; segments &middot; sub-sessions, Why it ends here, Commits sharing this segment, Sub-sessions spawned in this segment, &#9670; Summary at this commit (Worth keeping, Left to do) | The same lines on each card; the summary is a closed `details` | Kept, for the selected segment. "Why it ends here" is also written out: a hover title alone fails keyboard and touch. The summary is open for one segment and closed for several, so the conversation starts on the first screen. |
| Hovering or focusing a row highlights the commits that segment also covers: the pale row, a filled node with an ink ring, "same segment" | "Commits sharing this segment" as links | **Proposal**. |
| A merge commit: "This merge commit has no session of its own...", Merged pull request #40 and its title, the merged commits with "1 segment" and their marks | mergeSessionsBelow, the pull request, the merged commits | Kept; each merged commit opens that commit and moves the graph's selection to it. The row says "2 sessions via #40". |
| A commit with no session: "No session", "pushed without cxt" and its one-line reason; Manual notes with "Write a note" | noContext, OriginNote, noteHint, Write a note | Kept; the note form opens in place: **proposal**. |
| Notes about the commit: a note card (mina, 12-18 09:12) | Manual notes | Kept, under the conversation. |
| What the conversation shows: Conversation only, Prompts only, Everything | The same three, in a select | A segmented control with the same label: **proposal**. |
| The conversation beside the graph | A page of its own in the product | **Proposal**: the point of this direction. |
| Segment divider: "Segment 3", the SHA, Show from the beginning | The same | Kept. |
| Turns: "user", Claude or Codex; "Show the work before this answer (4 steps)" | The same; no time on a message | Juice's per-message times removed. |
| Sub-agent: "Asked a sub-agent", "Open the sub-session" | The same | Kept; the sub-session opening in place is a **proposal**. |
| Edge of a segment: "Segment 2 &middot; Show from the beginning"; at the end, the next segment, or "Segment 3 &middot; not pushed yet, so not shown" | The same links | Kept. |
| Masked secret: `{this is deleted by security policy}` | cxt's exact text | Kept. |
| A commit card closing each segment (subject, SHA, time) | The product has no commit card, file counts or diff | Juice's "4 files, +118 −4" and "Open the diff" removed; the card itself is a **proposal**. |
| States (Show this page, at the end of the side list): Only the commits are there, Nothing is there yet, A new repository, Could not load, No access; and for the open commit's segments: Segments could not load (with Retry), Segments not open to you | "Loading sessions", the empty setup steps, "The sessions could not be loaded. Nothing is lost; try again in a moment." with Retry and "What the server said", "Access denied" with "Sign in with another account" | Added; they were missing. The server message is sample text. "My repositories" on the no-access state comes from the product's 404 page. |

### Segments at a commit

A commit can have no segment, one, or several, and the draft had lost the list.
The context pane now holds it, as a switcher. From the top:

1. **The commit:** subject, sha, author and time, branch and pull request tags,
   the not-pushed state; Fork from this commit, Set as compare base, the compare
   bar.
2. **Segments at this commit (N):** one compact row per segment.
3. **The selected segment's details** (see the table above).
4. **The conversation:** Conversation only / Prompts only / Everything, and
   "Segment 2 &middot; Show from the beginning".
5. **Notes about the commit.**

How the switcher behaves:

- **One segment:** the same row as a plain header, no tab chrome.
- **Several:** the first is selected, in the product's order. Selected is a 4px
  ink bar, a bold title and `aria-selected`; hover underlines the title; focus is
  the 2px focus ring. None of them is color alone.
- **Keyboard:** a `tablist` with a roving tabindex: one tab stop; the arrow keys
  move (and wrap); Home and End; Enter or Space selects, and the focus stays on
  the row.
- **Address:** each row is a link to `#c-<sha>-s<n>`, so the address keeps the
  segment, Back works, and it works without the script.
- **Graph:** hovering or focusing a row highlights the other commits that
  segment covers. The graph rows keep "N segments" and the provider marks.
- **More than four:** four rows and "Show N more", beside the title; it shows
  the rest and moves the focus to the first of them. With six segments the
  conversation's first line is at 841px at 1440×900.
- **Narrow pane:** a row is one line when it fits and wraps to two when it does
  not; nothing is cut. The pane's minimum width is 400px, which a wrapped row
  fits; the graph's is 360px.
- **Phone:** the panes stack as list and detail; the rows become chips in one
  strip that scrolls sideways inside itself, and the selected chip is scrolled
  into view. The page never scrolls sideways.

| State | What the pane shows | In the sample |
|---|---|---|
| One segment | The row as a header, the details, the summary open | 2c90e7d51a, 4e19c07ab2 (not pushed yet) |
| Several | "Segments at this commit (3)", the first selected | b7d20f6e91 (two Claude Code, one Codex); 93ab5c1f7e (one Claude Code, one Codex) |
| A copy | "copy of 5b0e1d7a93" in the row and the details | b7d20f6e91, the second row |
| More than four | Four rows and "Show 2 more" | 0a7be1c934 (six) |
| Sub-sessions | The sub-session badge; "Sub-sessions spawned in this segment" | b7d20f6e91, 0a7be1c934 |
| No content | "no conversation" in the row; the details say why | 0a7be1c934, the fourth row |
| Merge commit | Where the sessions are, the merged pull request and its commits with their segment counts | 6f3a9c2e17 ("2 sessions via #40"), e08d4a62c3 (#7) |
| No session | "No session", the origin and its reason, the note form | 5d6e29f0b8 |
| Loading, could not load, not open to you | A skeleton; the product's error line with Retry; "No access" | Show this page |

What the design system decides and what cxthub decides: the design system gives
the row, its states, the keyboard pattern and the narrow and phone forms.
cxthub decides which segment is selected first, what the address keeps, and
which commits are highlighted; the mock-up only shows one way.

Wording kept from the product where the brief paraphrased it: "Commits sharing
this segment" (the brief: "Also covers"), "no conversation" ("no content"),
"alex's computer 2" ("alex &middot; computer 2").

Considered and not chosen:

- **Rows under the commit in the graph.** It makes the graph tall, and the
  column is narrow once the divider moves left.
- **The commit overview first, then the conversation.** The product's flow; it
  costs an extra click and a Back step every time.

### The commit graph: tokens and rules

`swiss/graph.html` is the rules page: what the design system decides and what
cxthub decides, one specimen sheet in light and dark (the eight lanes with their
measured contrast; the lines; the five node shapes, each default, selected,
focused and highlighted; branch and relation labels; the sizes), the rules, the
token table, and the same for the segment switcher (row states, one segment,
narrow and phone forms, the keyboard table). It is not an app screen.

The rules: never color alone, and every relation the graph draws is written in
the row too ("Squash-merged #40", "Rebased as e4f5a6b", "cherry-picked", a branch
name); the drawing is `aria-hidden`; solid is a Git parent or a merge, a squash
merge included, and dotted (2 3) is a link that is not a Git parent; a node's
shape says what it is and its fill says its state; past eight lanes, cxthub
reuses them from lane 1.

### The other pages against the product

| Page | Element | Real feature (cxthub) | What changed |
|---|---|---|---|
| All three | Header | Logo, "Sessions at commits", Product, Security, Pricing, Sign in, Sign up | Juice's links replaced; Pricing is marked current on the pricing page. The language switcher is left out: this repository is English only. |
| All three | Footer | Tagline, Pricing, Terms of service, Refund and automatic renewal policy, GitHub, Analytics choice | Replaced; "All rights reserved" dropped (the product has none). The operator line is left out: a mock-up has no real operator data. |
| Landing | Hero | "Where the code goes, the context follows." | Kept. "Sign up — create a repository, free" now sits under it, the slab's only filled button, with "See plans and prices" beside it: **proposal** for the placement (the audit asks for it). |
| Landing | Proposition band | The eyebrow, the subtitle and the three proof lines | Juice's copy replaced. |
| Landing | Get started (6 cells) | The product's five steps: sign up and create a repository, connect GitHub, install, `cxt setup https://cxthub.io/<creator>/<repository>`, work and push | Real order (sign up before install) and the real install commands; a sixth cell opens the Sessions tab. The short step titles are a **proposal** (en.ts has none). |
| Landing | Features | f1 to f6, Security as f5 | Real headings and text. |
| Landing | Graph excerpt and drawings | Illustrations with sample data | Times, segment lines and tags fitted to the product. |
| Landing | Plans band | Free, Basic $6, Pro $8, Enterprise $190 for 10 people, the launch offer until December 31, 2026 | Juice's plans and prices replaced. |
| Landing | Source code row | LICENSING.md: the client under Apache-2.0, the server and web app source-available | Paraphrased: **proposal** wording. |
| Pricing | Interval switch, four plan cards, offer badges and first-period lines | Pricing.tsx: "First month free", "First year 30% off" (40% for Enterprise), "Sign up for {plan}", Unlimited teammates, the includes list, Enterprise features with "Coming" on MFA and IP policy | Juice's cards rebuilt to match. Offer badges use the neutral outline tag; yellow stays for selection. |
| Pricing | Explainers, Compare plans, Questions and answers | The four explainers, PricingDetails.tsx, seven questions | Added from en.ts; the table scrolls inside its own region on a phone. |
| Billing | Top bar and side menu | The app's top bar; "Personal navigation": My profile, My organizations, My enterprises, Billing, Account settings | Juice's Repositories/Settings links replaced. |
| Billing | Space cards | "acme-labs: Pro", "Organization", status line (Active, Monthly, Launch offer), "Next payment", the seats line, the writers note, storage as used / limit, repositories, Cancel subscription; "alex: Free" with "Subscribe to Pro" | Real copy throughout. Juice's "Change plan", "Switch to annual" and the Enterprise card for an organization are removed: the product has none. |
| Billing | Checkout | The interval switch, seats, the seats hint, the storage line, "First month $0, then $8/mo", "1 seat × $8/mo", the Launch offer badge, the PayPal region notice, the consent line, Pay with PayPal | Matched; the region notice moved to the top in the info color, as the audit asks: **proposal** for the placement. |
| Billing | Next payment strip with the amount; "6 seats × $8/mo = $48/mo" on the card; the seat stepper's preview | The product shows no amount on a current plan | **Proposal** (the audit's main billing finding). |
| Billing | Cancel sheet | A browser confirm with "Cancel the subscription? The current plan stays until {date}, and nothing stored is deleted." | The same sentence, in a sheet that also says what happens until then, after, and always: **proposal**. |
| Billing | PayPal refusal | Any failure says "Something went wrong on CXTHub" | Says it was PayPal, what is unchanged, Retry and Contact us: **proposal** copy. |
| Billing | States: Short of seats, Loading, Not available, No permission | "Approve {count} seats at PayPal", "Loading billing", the unavailable line with Retry | Real copy; the no-permission line is **proposal** copy. |

### Proposals, in one list

Not in the product; kept because the brief or the audit asks for them, or
because they are the direction's point:

- the conversation beside the graph, the sub-session opening in place, and the
  commit card closing each segment;
- the segment switcher in the context pane (rows, not cards), the graph
  highlight from a row, "Why it ends here" written out, the note form opening in
  place, and on a phone the list and detail with chips;
- the segmented control for what the conversation shows (the product uses a
  select);
- the search field in the top bar; the author's name in a commit row;
- the line explaining On Hold;
- the theme toggle on every page;
- the app's "Show this page" switch and the server message in "Could not load";
- the landing's step titles, the hero CTA under the headline, the licensing
  sentence, and the graph excerpt and drawings as sample data;
- on billing: the amount strip, the amount on the card, the seat preview, the
  cancel sheet, the refusal copy, the no-permission line and the place of the
  region notice.

### The audit, finding by finding

| Audit finding | How the Swiss system addresses it | Page |
|---|---|---|
| Access denied is a dead end: one line, no navigation, nothing to focus (P0) | "No access" keeps the top bar and the menu, gives a heading, the product's hint, and two actions: Sign in with another account, My repositories | app |
| English screens declared `lang="ko"`; one tab title everywhere (P0) | `lang="en"` and a title of its own on each page | all |
| Gray text and borders below contrast (P0) | Every text and border pair is in `contrast.json` and passes in both themes; borders are 1px ink. Measured on the pages too: 0 texts below AA in any run | all |
| Settings controls without names; inputs without a focus ring (P0) | The settings screen is not a Swiss page. On the four pages every control has a name (axe: 0 violations) and every focus shows the 2px focus token, inputs included | all |
| No home after sign-in (P1) | Left out: the signed-in home is not a Swiss page. The logo goes home and the profile menu lists My profile | — |
| Billing shows no amount, no comparison, no result (P1) | The amount strip, the amount on the card and the seat preview (proposals); the price before Pay with PayPal; the cancel sheet; the refusal that names PayPal. The comparison is the pricing page's table, one link away: a personal space can only buy Pro, so an in-place comparison would offer choices it does not have | billing |
| No primary CTA on the landing's first screen (P1) | "Sign up — create a repository, free" right under the headline, the slab's only filled button; installing comes after signing up, as in the product's steps | landing |
| Raw server messages (P1) | "Could not load" says what happened and that nothing is lost, offers Retry, and keeps the server's words behind "What the server said". The invite screen is not a Swiss page | app, billing |
| Jargon and repeated explanations; secondary text at 11.8px (P1) | One plain line under On Hold (proposal); no paragraph repeats; reading text is 14px. Only mono labels, tags and hashes stay at 11 to 12px, Swiss's label size | app |
| No visual system (P2) | `swiss.css`: one file of tokens for all four pages, a dark theme, measured pairs. Each page still has its own CSS from Juice, so not every value comes from a token yet | all |
| Landing: the value is not said; install comes first; negative copy on the first screen; unreadable screenshots; no price; no security summary | The proposition band says what it is; sign-up comes first; the Claude Desktop note moved to the Agents row; the graph excerpt is real HTML at full size, not a screenshot; a plans band with the prices; Security as a feature | landing |
| Landing: the install box scrolls sideways at 375 without a keyboard | Commands wrap; no horizontal scroll at 375 on any page | landing |
| Billing: every row has a black button of the same weight | One filled button per card (Subscribe to Pro); cancel is a red text button | billing |
| Billing: the unchanged seat button is faded to 2.3:1 | The PayPal button appears only with a preview, after a change | billing |
| Billing: cancel is one browser confirm | A sheet with the product's sentence, what happens until and after the end date, and Keep Pro | billing |
| Billing: terms links in browser blue | Ink, underlined, like every link | billing |
| Billing: the Korea notice only at the end, as secondary text | At the top of the checkout, in the info color | billing |
| Billing: storage limit unclear, space or repository | The space card shows the space's meter; each repository says "Included in its space's Pro" or shows its own limit on Free | billing |
| Billing: the account menu takes a quarter of a phone screen; the checkout runs past 1,000px | The menu is a two-row ruled grid, about 80px; the checkout is about 590px at 375 | billing |
| Billing: the enterprise notice uses the error red | Left out: no sample space is an enterprise | — |
| Page landmarks and headings | One `main` and one `h1` on each page | all |
| Target size (WCAG 2.2) | axe's target-size rule passes on every page | all |
| Material for an identity: commits cut the conversation; the graph as a line language; a third color that does not clash with the agents; the "why"; Git words as type; the redaction bar | The segment divider and the commit card; the graph in the app and on the landing, with lane colors; yellow for selection, lanes away from orange and indigo; the landing's "Carry the why" band; mono hashes and MM-DD HH:MM times; the mask in a black box | all |
| Material for an identity: the token heatmap; Korean and English parity | Left out: the heatmap lives on the profile, not a Swiss page; this repository is English only | — |
| Design system: tokens (neutrals, a brand color, agents, statuses with three values, AA, type, a 4px grid, layers, motion, a focus ring, a dark theme) | All in `swiss.css`. Left out on purpose: radius steps and shadows (Swiss is square and flat). Partly: four layers instead of six; the pages' breakpoints are 1199, 960 and 800, not 600, 900 and 1200 | all |
| Design system: components | Buttons (filled, outline, text, danger), icon button, search and number inputs, radios as segmented controls, the seat stepper, command blocks with Copy, menus, the comparison table, cards and list rows, badges (visibility, plan, status, agent), four notice levels, the cancel sheet, the storage meter, breadcrumb, empty state, skeleton. Not built: select, switch, toast, avatar, a loading button | all |
| Design system: product components | Commit graph row, turns (user, agent, sub-agent, collapsed tool steps), segment divider, session card, masked value, pricing card and table, setup steps. Not built: the token heatmap | all |
| Design system: five states for each data area | App: loading, empty (a new repository), error, no permission; partial is the dotted stub and Show older commits. Billing: loading, not available, no permission, short of seats, PayPal refused | app, billing |
| Design system: one save model; the type-the-name pattern; home, access-denied and 404 shells | Left out: no settings forms or deletions on these pages; only access denied is built | — |

Earlier analyses in this README, same way:

| Earlier finding | Now | Page |
|---|---|---|
| Light only; no theme toggle | Dark theme and toggle on every page | all |
| Landing: muted `#777` at 4.48:1 (4 texts), pale `#e4e4e4` labels at 1.27:1 (2) | Muted is `#767676`, 4.54:1; the labels are bold ink | landing |
| Disabled stepper sign at 4.48:1 | Muted token, 4.54:1 | billing |
| Phone navigation: the wordmark shares a row and Security wraps | The wordmark and the theme toggle on one row, the links in a 2 by 2 grid below, then Sign in and Sign up | landing, pricing |
| The app's repository name ends in an ellipsis on a phone | The owner name hides on a phone (still read aloud) and the repository name fits | app |
| Swiss has no error or warning color; the refusal is only a 3px ink edge | Status tokens; the edge stays and now carries the status color | billing, app |
| Sheets have no backdrop | The scrim token behind the cancel sheet and the phone drawer | billing, app |

### Checks

144 runs, all passing. After the segments work, landing, pricing and billing
were run again on the page itself (their other states were last run on the
previous commit; `swiss.css` only gained tokens and classes they do not use). Run with Playwright and axe-core (`wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`,
`wcag22aa`), at 1440 and 375px, light and dark. "Texts" are the visible texts
measured against what is drawn behind them; "overflow" is horizontal scroll.

| Page | States opened | Runs | Lowest text contrast (light / dark) | Below AA | axe | Overflow |
|---|---|---|---|---|---|---|
| landing | the page | 4 | 4.54 / 7.46 | 0 | 0 | 0 |
| pricing | the page | 4 | 4.54 / 7.46 | 0 | 0 | 0 |
| billing | the page, checkout monthly and annual, cancel sheet, 7 seats, short of seats, PayPal refused, loading, not available, no permission | 40 | 4.54 / 7.15 | 0 | 0 | 0 |
| app | the page; seven open commits (one segment, three, six and the sixth selected, a merge, no session, not pushed yet); a row focused; Show 2 more; Dark and Light pinned; loading, a new repository, could not load (and its details), no access; the three segment states; the note form, every summary and every Fork open | 92 | 5.37 (4.94 with Dark pinned) / 4.94 | 0 | 0 | 0 |
| graph (rules page) | the page | 4 | 12.29 / 9.98 | 0 | 0 | 0 |

Also checked: the theme toggle on every page (the app and the rules page:
36 combinations of system theme, viewer theme and toggle, 0 wrong); the
switcher by keyboard (arrows, Home, End, Enter, Space, Show 2 more) and without
the script (the right row selected for every address); the menu at 1920 open and
closed and after a reload; the drawer at 375 (Escape, a tap outside); the
divider by keyboard and by pointer; each page without its script.

### Still open

- The landing keeps Juice's two small reveal scripts; the page works without
  them. The app has the menu and divider script the brief allows. Pricing and
  billing have none.
- Closed with design system v2: every value in the pages is a token, and the 404,
  members, settings, invites, organization and enterprise screens are drawn.

## Editorial: `editorial/`

### The system

- **Fonts.** Newsreader 400 and 700 for headlines, prices and the brand; Fraunces
  700 for the pull quote and titles; Manrope 400 and 700 for text and the
  interface; JetBrains Mono 400 for hashes and commands.
- **Type sizes.** Headline 50/52.5 (36/40 on a phone). Prices 36/40. Pull quote
  38/45. Step titles 28/33, capability titles 20/24. Text 15/23, deck 17/26,
  interface 11 to 13.5. Kickers 10/700, uppercase, tracked 0.08em. Footer
  wordmark 295.
- **Colors and their jobs.** Paper `#fffdf8`: the page. Panel `#f9f6ec`: product
  panels and the sidebar. `#f5f2e8`: the current row. `#f7f4ef`: Claude's
  bubbles. `#fbf9f5`: light buttons. Ink `#121212`: text. Black `#000`: the
  primary button and alex's bubbles. `#222`: panel text. `#595959`: secondary
  text. `#888` and `#aaa`: quiet labels. Warm rules `#e2ded4`, `#ddd9d0`,
  `#d5d0c5`, `#eee`. Rust `#8c2d19`: the one accent. Code `#514a3b`, `#8a6d1b`,
  `#687a3d`. Terminal `#211f1f` framed in `#3a3737`. Footer `#121010` with `#ddd`
  text and a `#817d76` wordmark.
- **Spacing.** A container of 86% (1238px at most; 92% on a phone). Sections
  56 to 88px apart; panels padded 20 to 24px.
- **Radii, borders, shadows.** Radius 0, except 12px chat bubbles and round dots
  and avatars. Warm 1px hairlines; 3px rust edges on special rows. No shadow.
- **Images.** No photographs (the one portrait was removed in the first round).
  Feather-style line icons, 14 to 16px, stroke 1.3 to 1.6; a black disc with an
  arrow as Juice's brand mark (now CXTHub's logo).
- **Copy.** A magazine's framing: an issue bar, kickers, a pull quote, steps;
  plain sentences inside.
- **The idea.** A magazine issue: articles paired with product panels and
  ledgers, closed by a dark footer with a giant wordmark.

### The pages

- **pricing.html.** The landing's header and issue bar ("Plans and prices").
  The headline at the landing's size beside the deck, the billing switch (the
  app page's toggle) and the launch offer. Plans are the landing's price ledger,
  four columns, with first-year lines, the lists and a button each (Choose Pro
  black). "Under every plan" is a ledger of four Fraunces titles; the four
  questions are Fraunces titles over plain answers. The landing's dark footer
  closes it.
- **billing.html.** The app page's header and sidebar ground. The next payment
  is a product panel: a rust kicker and $48 at the headline size, then For,
  Paid with, Last receipt. Each space opens with a rust kicker (Organization,
  Personal space) and a Fraunces name. "6 seats × $8 = $48/mo" is set in
  Newsreader. The stepper's number uses the price face. The PayPal refusal is a
  panel with a 3px rust edge. All of Core's sheets and states are there.
- **app.html.** See "The app pages".

### Changes on the Editorial pages Juice made

- Landing: the fact corrections from the first round stay. A panel after the
  pull quote holds the commit graph excerpt (see "The commit graph").
- App, set to the landing's palette: the rust tint `#f7ece8` → `#f5f2e8`, the
  landing's sidebar ground. Small text in `#888` (3.2 to 3.5:1) → `#595959`, the
  landing's muted ink. Fonts were already the landing's.
- App, facts: the mask shows `{this is deleted by security policy}`; Open on
  GitHub stays in the mock-up and is gone from the commit that is not pushed,
  which no pull request lists either; the brand links to the landing page.
- App, agents: a round orange or indigo dot beside each Claude Code, Codex and
  Claude; rust marks no agent.
- App, markup: Juice's script is gone. The graph it drew is drawn per row
  instead, so it lines up at any row height; each row is a link named by its
  own text; the signed-in chip carries its name as text. On a phone the search
  row now takes the full width, as Juice's own rule meant (`width: 100%` was
  overridden by `flex: 1`), and below 480px the wordmark is hidden from view
  (not from screen readers) so the repository name and "public" fit.

### Gaps

- Light only on all four pages; dark mode is not done yet. No theme toggle.
- Text below WCAG AA, on the landing only (Juice's, kept 1:1): `#888` on paper
  or panel, 3.23 to 3.49:1 (9 texts); terminal comments `#595959` on `#211f1f`,
  2.34:1 (4); code strings `#687a3d` on the panel, 4.37:1 (2). The app page and
  the graph excerpt pass (lowest 6.25:1). Pricing and billing use only pairs
  that pass.
- 375 px, landing: the header's Sign up button and the footer's install command
  run past the right edge (the page scrolls sideways by 92px), as in the first
  round. On a phone, pricing hides Sign in and lets Sign up wrap, and the
  footer's install command on pricing and billing ends in an ellipsis; nothing
  runs past the edge there or on the app page.

## Technical: `technical/`

### The system

- **Fonts.** JetBrains Mono only: 400 for text, 500 for headings and prices, 600
  for the brand.
- **Type sizes.** 34/40 for the hero (28/34 on a phone), 22 and 26 for prices,
  20/27 for section titles, 12.5 to 13 for text, 12 for tags and buttons, 10.5
  and 9.5 (uppercase) for notes and footer tabs.
- **Colors and their jobs.** Page `#0e1015`; panels `#0d1015`, `#0d1014`,
  `#0f1218`; hovers `#11141b`, `#141720`. Inks `#f5f6f8` (titles), `#c7cbd3`,
  `#8b919c` (text), `#6e7582` (meta), `#565d69` (dim). Cyan `#5eb4d0`: tags,
  primary buttons, icons; `#7cc0d8`: highlighted words and prices; `#3d9ab5`:
  the rule under section heads; `#1b4b5c` wash and `#24788e` edge: the live
  row and the chosen toggle; a cyan glow. Lines `#1c2029`, `#20242d`, `#242934`,
  `#2d3340`. Status: green `#3fb950`, violet `#a78bfa` (open source), red
  `#e05252`, amber `#d29922`.
- **Spacing.** A 950px column with edge lines; sections 64px apart; section heads
  28px over a cyan rule; table cells 22px by 18px.
- **Radii, borders, shadows.** Radius 2px on buttons and chips. 1px lines. The
  only shadow is the cyan glow on the live row.
- **Images.** No photographs. Line icons, stroke 1.75; a crosshair seal; a
  terminal prompt in a square as Juice's brand mark (now CXTHub's logo).
- **Copy.** Terse: bracketed tags (`[01]`, `[REPO]`), `$` commands, a word or two
  in cyan inside a title.
- **The idea.** A drafting sheet with one live row.

### The pages

- **pricing.html.** The landing's header and edge-lined column. "Start free. Pay
  only for the people who write." at the hero size, the billing switch (the
  landing's own, driven by radios), and the launch offer. Plans are the
  landing's comparison table, plans as columns: For, Price, First period,
  Covers, Storage, Repositories, Seats, Sign-in and control, and a row of
  buttons (Choose Pro in cyan). "Under every plan" is a list of checked rows;
  the four questions are the landing's FAQ rows, opened with `<details>`.
- **billing.html.** The app page's header, a settings ledger on the left. The
  next payment is the live row: cyan wash, cyan edge, the glow, $48 at the hero
  size. Each space is a section head (cyan tag, name, owners) with a status
  chip (Active in green). Rows hold the plan ("6 seats × $8 = $48" as a price),
  the stepper (cyan signs, the number as a price), storage in the cyan family,
  and the actions. The PayPal refusal has a red edge; the Korea notice in the
  checkout has an amber one. All of Core's sheets and states are there.
- **app.html.** See "The app pages".

### Changes on the Technical pages Juice made

- Landing: the fact corrections from the first round stay. The "What you get"
  section holds the commit graph excerpt before the session reader (see "The
  commit graph").
- App: fonts and colors were already the landing's. Small text in `#6e7582` and
  `#565d69` (2.9 to 4.1:1) → `#8b919c`, the landing's body grey; text on the
  selected row's cyan wash → `#c7cbd3`; the chosen toggle → `#7cc0d8`, the
  system's highlight cyan.
- App, facts: the mask shows `{this is deleted by security policy}`; Open on
  GitHub stays in the mock-up and is gone from the commit that is not pushed;
  the brand links to the landing page.
- App, agents: an orange or indigo ring beside each Claude Code, Codex and
  Claude. The sub-agent card was violet, a lane color here and close to Codex's
  indigo; it is now in Claude Code's orange and says "Claude Code sub-agent".
- App, markup: Juice's script is gone. Its graph drawing is kept; each node now
  says which commit it is, and the commit that is not pushed hangs from
  b7d20f6e91 in retry-queue's green, dashed. Each row is a link named by its
  own text. Below 480px the wordmark is hidden from view (not from screen
  readers) so the repository name and "Public" fit.

### Gaps

- Dark only on all four pages; light mode is not done yet. No theme toggle.
- Text below WCAG AA, on the landing only (Juice's, kept 1:1): meta `#6e7582`
  on the page, 3.97 to 4.11:1 (32 texts); dim `#565d69`, 2.87:1 (9); cyan
  `#5eb4d0` on the wash, 4.04:1 (2); step numbers `#8b919c` on the live row,
  3.00:1 (2). The app page and the graph excerpt pass (lowest 4.71:1).
- The webhook-signatures lane is the system's violet `#a78bfa`, which sits near
  Codex's indigo `#5E68F0`; the lane is always named in words beside it.
- On pricing and billing the system's passing pairs are used instead: small
  grey text is `#8b919c` (6.01:1), not `#6e7582`, and the chosen toggle is
  `#7cc0d8`, the system's highlight cyan, on the wash (4.71:1), not `#5eb4d0`.
- 375 px: the landing's setup panels run 18px past the edge, as in the first
  round. The pricing table scrolls sideways inside its frame, as on the landing.

## The logo

The mark beside the name is CXTHub's puppy logo, from the owner's two files
(light theme and dark theme, December 2026), in place of the marks Juice drew.
Which file a spot uses depends on the surface behind it, since each direction
has one theme only:

| Spot | Surface | Logo |
|---|---|---|
| Swiss footer (landing, pricing, billing), 100px, 70px on a phone | white | light theme: a `#2f2f2f` circle |
| Swiss app and billing bar, 14px | black | dark theme: a `#f6f6f6` circle |
| Editorial header, 24px (22px on the app page) | paper | light theme |
| Technical header and footer, 14px | the dark sheet | dark theme |

Each spot keeps the size of the mark it replaces, so nothing else moved; at 14px
the puppy still reads on a 2x screen. The Swiss landing and pricing navigation
had the name and no mark, and still do. The puppy is cut out of the circle, so
it takes the color of the surface behind it.

How the files were prepared, without changing either drawing:

- Both files paint an off-white square behind the circle (`#fdfdfd`, `#fefefe`,
  `#fcfcfc`). Those shapes are left out, so the logo sits on the page's ground.
- The light-theme file is a raw trace of 709 KB. Its dark circle is about 600
  interlocking pieces in two greys, `#2f2f2f` and `#313131`, and each seam
  between two pieces is drawn twice, once each way. Dropping the edges drawn
  twice leaves the outline itself, point for point: one path of 15 KB, filled
  `#2f2f2f`. Drawn at 2048px against the original's dark pieces, it differs in
  12 of 4.2 million pixels, all faint edge pixels where the old seams were. A
  33-unit speck in the drawing is kept.
- The dark-theme file's circle (5 KB) is used as it is.
- Each is cropped to its circle, so both fill the same box.
- A page holds the logo once, in a hidden `<symbol>`, and places it with `<use>`.

## The commit graph

The graph is the core of CXTHub, so every app page is built around it and each
landing page shows a few of its rows. How each direction draws it:

- **Swiss.** One Juice call (below). Every lane is the graph ink `#222` at 1.5px
  with hollow nodes ringed in black, so lanes are told apart by position and by
  the branch label in words, not by color; a branch joins with a rounded elbow,
  as in the landing's own line drawings. The squash join is dotted in `#777`;
  the commit not pushed and the history below the window are dashed.
- **Editorial.** One Juice call (below). Lanes take the landing's inks: main
  `#121212`, retry-queue rust `#8c2d19`, retry-backoff olive `#687a3d` (the
  code-string color), webhook-signatures ochre `#8a6d1b` (the keyword color).
  2px lines, nodes ringed 2.5px on the paper, curves where a branch leaves or
  joins; the squash join and the commit not pushed are dashed 3 on, 3 off.
- **Technical.** One Juice call (below). Juice's own drawing is kept: lanes in
  the landing's status colors, main cyan `#5eb4d0`, retry-queue green
  `#3fb950`, retry-backoff amber `#d29922`, webhook-signatures violet `#a78bfa`;
  1.75px S-curves between nodes; the squash join dashed in amber.

The same in all three:

- The window: twelve commits on four branches, newest first. Pull request #42
  is open; #40 was merged by squash as 6f3a9c2e17, drawn with a dotted join to
  d41c7b9e02, the newest commit of its branch (the join is only drawn: it is not
  a Git parent, and the row says "merged by squash" in words); #7 was merged as
  the merge commit e08d4a62c3. 5d6e29f0b8 has no
  session yet. 4e19c07ab2 is not pushed: it is shown apart, above the commits
  GitHub holds, for alex only. 0a7be1c934's parent is older than the window, and
  its row says the history goes on below.
- Each row gives the subject and short SHA, the author and day, the branches
  whose newest commit it is, the pull requests that list it, the pull request
  merged as it, and its sessions: the agent named in words beside its mark, and
  the size in turns. 6f3a9c2e17 stands for the sessions of #40's own commits.
- Each row is a link, reached and opened with the keyboard, and named by its
  own text with hidden commas, in this order: SHA, subject, branches, pull
  requests, author and day, agent and size. It begins, for example,
  "b7d20f6e91, Skip duplicate events in the retry queue, branch retry-queue,
  PR #42", and ends "Claude Code, 22 turns, part 2 of 3".
- No script. Opening a commit is a link to `#c-<sha>` and `:target`; marking a
  branch or a pull request, the compare base and the conversation modes are
  radios; the phone folds are checkboxes. Marked rows get a bar and a fill;
  the others are not faded.
- On the landing pages the excerpt shows five rows (2c90e7d51a, b7d20f6e91,
  93ab5c1f7e, 6f3a9c2e17, d41c7b9e02) with b7d20f6e91 opened to the turns that
  produced it and the commit cutting across them. It is built from the
  landing's own type, inks, rules and spacing, drawn as the app draws its
  lanes, and each row leads to that commit on the app page. Everything else on
  the landing pages is unchanged.

## The app pages

None of the three landing pages has a graph, a conversation, turns, a diff or a
pane layout, so each direction got one extra Juice call for `app.html`, with
`reference_ids` set to its landing generation. Model `juice-1`, no images, no
`count`. These calls replaced the first round's app calls (listed last), whose
pages had a commit list and no graph. Fonts came back the same as each
landing's; the few colors of their own are set to the landing's, as listed
under each direction, and nothing else about the look changed.

| Direction | App generation | Reference (landing) |
|---|---|---|
| Swiss | `gen_NPWrloIuidgiucFN5LhHaQEN` | `gen_md3xdKvWITn_-gepCRSS_Lgj` |
| Editorial | `gen_A3mjaAm98092ALgCVb-bdJ8q` | `gen_8wdL2nTDJAxSmrrnSrZxprLn` |
| Technical | `gen_5K-uPwkRmI2A_Q6y26Y6UlIp` | `gen_MttcJZHjtnCz51H_Ym6DFMJ-` |

Each page shows what the brief asked for: the side list (not pushed, worktrees,
branches, pull requests), the graph, the selected commit's summary and
conversation with the commit cutting across it, "Not pushed", "No session yet",
and on a phone the side list, graph and summary folded into bars so the
conversation starts on the first screen. The sub-agent lines inside "Show the
work" are Juice's sample content.

The brief, the same for all three, with no style words:

```text
The app screen of CXTHub (cxthub.io): a repository's Sessions tab, with the commit and pull request graph in the middle. The graph is how a reader finds the conversation behind a commit.

The repository is acme-labs / checkout-service, public. alex is signed in. At the top: a search field, "Search commits, branches, conversations".

On one side, a list:
- Not pushed, only you: 1 commit. Key retries by event id, not by delivery, 4e19c07ab2, on retry-queue, 14 turns with Claude Code.
- Your worktrees: checkout-service on retry-queue; checkout-service-main on main.
- Branches: main; retry-queue; webhook-signatures; retry-backoff.
- Pull requests: #42 Skip duplicate retry events, open, retry-queue into main, 2 commits. #40 Add a retry queue for failed deliveries, merged by squash. #7 Accept signed webhooks, merged.
Choosing a branch or a pull request in this list marks its commits in the graph.

In the middle, the graph: the repository's history as GitHub has it, newest commits at the top. Each branch has its own lane; merges join the lanes. Only a window of recent commits is drawn. Each row shows the commit's subject, its short SHA, its author and day, the branches whose newest commit it is, the pull requests that list it, the pull request that was merged as it, and its conversation: the agent, Claude Code or Codex, always named in words, and the size in turns, or "No session yet". Two commits can be compared: Set as compare base, then pick a second commit.

Shown apart, above the commits GitHub holds: Not pushed, only you see this. Key retries by event id, not by delivery, 4e19c07ab2, alex, Dec 17, Claude Code, 14 turns, part 3 of 3 of the session. Its parent is b7d20f6e91.

The rows, newest first:
- Update the README with the retry flow. 2c90e7d51a. mina, Dec 18. Newest commit of main. Claude Code, 6 turns.
- Skip duplicate events in the retry queue. b7d20f6e91. alex, Dec 17. Newest commit of retry-queue. In pull request #42. Claude Code, 22 turns, part 2 of 3 of one session. This is the selected commit.
- Log each retry with its event id. 93ab5c1f7e. alex, Dec 17. On retry-queue, in pull request #42. Claude Code, 5 turns, part 1 of 3.
- Add a retry queue for failed deliveries (#40). 6f3a9c2e17. priya, Dec 16. On main. Pull request #40 was merged by squash as this commit, so the pull request's own commits are not in main's history. This commit also stands for their sessions: Codex, 2 sessions, 19 turns. A dotted line joins it to d41c7b9e02, the newest commit of the pull request's branch; the dotted line is drawn, but it is not a Git parent.
- Back off between retries. d41c7b9e02. priya, Dec 16. Newest commit of retry-backoff. In pull request #40. Codex, 8 turns.
- Add the retry queue. a8e57c03f1. priya, Dec 16. On retry-backoff, in pull request #40. Codex, 11 turns.
- Merge pull request #7 from webhook-signatures. e08d4a62c3. mina, Dec 16. On main. Pull request #7 was merged as this commit; it joins the webhook-signatures lane into main. Its sessions are on the commits of the branch.
- Add tests for signature parsing. c51f8b20d7. mina, Dec 16. Newest commit of webhook-signatures. In pull request #7. Codex, 9 turns.
- Fix signature header parsing. 81fa3c5d04. mina, Dec 16. On webhook-signatures, in pull request #7. Codex, 17 turns.
- Refresh the setup guide. 5d6e29f0b8. jonas, Dec 15. On main. No session yet: pushed without cxt.
- Start the checkout service. 0a7be1c934. priya, Dec 14. On main. Claude Code, 11 turns. Its parent is older than this window: the history goes on below.

The lanes: main runs through 2c90e7d51a, 6f3a9c2e17, e08d4a62c3, 5d6e29f0b8 and 0a7be1c934. retry-queue leaves main at 6f3a9c2e17 and holds 93ab5c1f7e and b7d20f6e91. retry-backoff leaves main at e08d4a62c3 and holds a8e57c03f1 and d41c7b9e02. webhook-signatures leaves main at 5d6e29f0b8, holds 81fa3c5d04 and c51f8b20d7, and joins main again at e08d4a62c3.

On the other side, what the selected commit holds.

The open commit: Skip duplicate events in the retry queue, b7d20f6e91, by alex on December 17, 2026 at 14:41. Branch retry-queue, pull request #42. Claude Code, part 2 of 3 of the session. Actions: Fork from this commit, Set as compare base, Open on GitHub.

Summary at this commit: Retries were keyed by delivery id, which changes with every retry, so one event could run twice. Handled events are now recorded for seven days and checked first.
Worth keeping: The provider retries for three days. Event ids stay the same across retries.
Left to do: Key the queue itself by event id.

The conversation. What it shows: Conversation only, Prompts only, or Everything.
It starts where the commit before cut it: Log each retry with its event id, 93ab5c1f7e, December 17 at 13:58, the part before this one.
- alex, 14:02: Some webhooks are charged twice. Find out why before you change anything. To replay one, use WEBHOOK_SECRET= followed by the secret, which was masked before upload.
- Claude, 14:05: Show the work (4 steps): Read src/queue/retry.ts; Grep deliveryId; Read src/webhooks/handler.ts; Bash npm test -- retry. Then: The queue keys each job by delivery id. The provider sends a new delivery id with every retry, so a retried event looks new and runs again. The event id stays the same. Two ways to fix it: 1. Key the queue by event id. 2. Record handled events and check them before running. This also covers an event that comes back after its job has left the queue.
- alex, 14:11: Take the second. How long do we keep handled events?
- Claude, 14:12: The provider retries for three days. I would keep them for seven, so a late retry never finds an empty table.
- alex, 14:13: Seven is fine. Write the reason down in the code, someone will ask.
- Sub-agent, 14:26: Claude asked a sub-agent: Check the migration for locks. Open its conversation. Its report: the migration only creates a new table. It takes no lock on orders.
- Claude, 14:40: Show the work (9 steps): Read src/jobs/nightly.ts; Write migrations/0042_handled_events.sql; Edit src/queue/retry.ts; Edit src/jobs/nightly.ts; Write src/queue/retry.test.ts; Bash npm test -- retry; Edit src/queue/retry.ts; Bash npm run lint; Bash npm test. Then: Done. The queue checks handled_events first and skips what it has seen. The nightly job removes rows older than seven days. 42 tests pass, including one that replays the same event three times.
Here the commit cuts across the conversation, where it happened: Skip duplicate events in the retry queue, b7d20f6e91, committed at 14:41, 4 files, +118 −4. Open the diff.
- alex, 14:52: Now key the queue itself by event id, so the delivery id no longer matters.
Read on: part 3, Key retries by event id, not by delivery (not pushed yet).

Each commit row can be reached and opened with the keyboard, and a screen reader reads it as text, for example: b7d20f6e91, Skip duplicate events in the retry queue, branch retry-queue, pull request 42, Claude Code, 22 turns.

On a phone the conversation starts on the first screen. The side list, the summary and the actions fold away above it, and the graph folds into a narrow rail or a short list above it.
```

The first round's app generations, no longer used: Swiss
`gen_EkseCYp9gs6gwgJG-W_5X5s-`, Editorial `gen_14SUwZo1kub3eI1RPmVEflo9`,
Technical `gen_tylEZR3wnvIL1B0f9qY-dsYM`.

## What could not be built from a system alone

- **Swiss** has no color for an error or a warning. The PayPal refusal and the
  Korea notice are marked only by a 3px ink edge, the app page's sub-agent
  row. It has no backdrop for a sheet either: sheets sit on the page with a 1px
  black frame and nothing dimmed behind them.
- **Editorial** has no error color either; the refusal uses the rust edge, the
  same as the app's highlighted rows. Sheets have no dimmed backdrop.
- **Technical** sets its own active toggle and its small grey text below AA;
  pricing and billing use the system's passing pairs instead (see its gaps).
  The sheet backdrop is the page color at 72%, the way the system already
  tints its own colors (the glow, the status chips).
- **All three** needed a seat stepper, a storage bar and sheets, which none of
  the Juice pages has. Each is put together from that direction's own toggles,
  rules and inks; no new font, color, radius, shadow or icon style was added.

## All three

- Focus is visible on every control of all twelve pages, checked by tabbing
  through each page.
- Juice's landing pages use inline JavaScript (reveals, accordions, the price
  switch, copy buttons); they keep it because they are kept 1:1. The app pages
  and the graph excerpts have none; pricing and billing have none either. Since
  Swiss was chosen, its app has a small script for the menu and the divider.
- External assets: Google Fonts only. No photographs anywhere.
- "Open source": the brief says "The source code is open." Some Juice pages say
  "open source". Only the MIT and "every repository" claims were corrected; see
  `LICENSING.md` in cxthub for what is open source and what is source-available.
- How it was measured: every page at 1440 and 375px, looked at from top to
  bottom next to its landing page; every visible text measured against what is
  drawn behind it with the WCAG 2.2 formula, plus axe; each sheet and state
  opened (cancel, change plan, comparison, checkout monthly and yearly, PayPal
  refused, 5, 6, 7 and 8 seats). `scripts/contrast.mjs` reads token pairs from a
  `contrast.json` next to a stylesheet; Editorial and Technical have none,
  because the Juice pages' pairs below AA would fail the repository check.
  Swiss had one (`swiss/contrast.json`); since v1 its pairs are measured from
  `tokens/contrast.json`.
- Juice's terms (section 2, updated December 10, 2026) assign the output to the
  customer, who may publish, distribute and license it without attribution.
- Facts come from the brief, from Core's pages, and from cxthub's `en.ts`,
  `LICENSING.md`, the `cxt` command list and its source.

## How the landing pages were made

Juice MCP server, model `juice-1`, one `create_generation` call per style,
without `count`. Each prompt is the style line, a blank line, then the brief,
word for word. Generations: Swiss `gen_md3xdKvWITn_-gepCRSS_Lgj`, Editorial
`gen_8wdL2nTDJAxSmrrnSrZxprLn`, Technical `gen_MttcJZHjtnCz51H_Ym6DFMJ-`
(December 21, 2026). The HTML was downloaded from each generation's `html_url`
unchanged before the corrections below.

### The style lines

```text
Style: Swiss typographic minimalism (type and grid only).
Style: editorial design (magazine, newspaper).
Style: technical drawing style (grid lines, annotations, monospace type).
```

### The brief

```text
A landing page for CXTHub (cxthub.io).

What it is: Git-native context for coding agents. CXTHub keeps each Claude Code and Codex session with the Git commits it produced. Once a commit is pushed, teammates read the conversation behind it, right beside the code.

Who it is for: developers, teams and open-source projects that code with Claude Code (terminal, IDE, Desktop Code tab) or Codex (CLI, app, IDE). The Chat tab of Claude Desktop is not covered.

The problem it solves: the code survives, the "why" behind it does not. Context feels obvious as you write it and is gone a week later; left to people, it never gets saved.

How it works:
1. Sign up and create a repository on CXTHub. It is free.
2. Connect it to its GitHub repository with the CXTHub GitHub App.
3. Install the cxt command-line tool.
   macOS and Linux: curl -fsSL https://raw.githubusercontent.com/wnsdy95/cxthub/main/distrib/install | sh
   Windows (PowerShell): irm https://raw.githubusercontent.com/wnsdy95/cxthub/main/distrib/install.ps1 | iex
4. In your clone, run setup once with the address on your repository page: cxt setup cxthub.io/<creator>/<repository>
5. Work with Claude Code or Codex as usual, then commit and push. Nothing to save by hand: cxt reads what the tools already recorded, cuts each session at the commits it made and uploads it.

What you get:
- Sessions tab: each commit leads to the part of the session that produced it, with a summary of what was done and what was left to do.
- Work not pushed yet: your own sessions whose commits are not pushed are listed apart, and only you read them until you push.
- Read the session, not just its result: the prompts and the agent's answers first, the tool work one click away, and sub-agent requests and reports as rows of their own.
- Secrets: known secret formats and the values you list in .cxtsecrets are masked before anything leaves your computer. The shared .cxtsecrets list is end-to-end encrypted (AES-256-GCM). Share the team's agent settings too.
- Public or private repositories with five roles: viewer, puller, member, maintainer, owner.
- Agents can read the kept sessions through CXTHub's read-only MCP server.
- The source code is open.

Pricing: start free, pay only for the people who write. People who only read are free, there is no limit on teammates, and there is no charge per agent or session. Public repositories are free with unlimited storage (fair use).
- Free: 1 GiB for each private repository.
- Basic: $6 per seat per month, for one repository, 10 GiB.
- Pro: $8 per seat per month, for a personal space or an organization, 10 GiB per seat.
- Enterprise: $190 per 10 people per month, SSO and domain verification, no storage limit.
Annual billing is two months free. A seat is a person with write access.

Calls to action: "Sign up — create a repository, free" and "See plans and prices".
```

### Facts corrected on the landing pages

**Swiss**

- `$ cxt session` (under two figures) became `$ cxt segments`. cxt has no
  `session` command; `cxt segments` shows the sessions of the folder cut at
  their commits.
- The label "MODELS" (and its section's accessible name) became "AGENTS":
  Claude Code and Codex are coding agents, not models.
- Left as Juice made it, worth a look: the figure's menu reads REPOSITORIES,
  SETTINGS, LOGOUT (the web app says "Sign out"); the footer says "All rights
  reserved."

**Editorial**

- The hero byline "By Daniel (wnsdy95) &middot; Open Source &middot; MIT License" sat beside
  a generated portrait of a man. It invented an author for the real account,
  and CXTHub is not MIT-licensed (the `cxt` client is Apache 2.0; the server and
  web app are source-available under PolyForm). The portrait, "By Daniel
  (wnsdy95)" and "MIT License" are removed; "Open Source" stays. The portrait
  was Juice's only photograph, so this direction has no `images/` folder.
- "12 min read" became "4 min read": the page holds 945 words, read at 238
  words a minute.
- Step 1: "Every repository is open source, free to read and fork on GitHub"
  became "CXTHub’s source code is open, free to read and fork on GitHub".
  Repositories can be private.
- The repository screen listed Home, Readme, Issues, Insights, Sessions, Team,
  Time Machine, Secrets and Settings. It now lists the real tabs: Sessions,
  Members, Settings. Its panel "Home / Welcome to acme/web-app on CXTHub." became
  "Sessions / No session has been uploaded for this repository yet.", the real
  empty state.
- `install.sh` became `install` (twice): the script is `distrib/install`.
- The feature "Agents share what they find" became "Team settings".
- The Sessions preview lost a "Send" button: nothing is sent from the Sessions tab.
- Secrets panel: `CXT_API_TOKEN` became `CXT_TOKEN`; `***MASKED***` became
  `{this is deleted by security policy}`, cxt's default mask text;
  `CXT_TELEMETRY` became `CXT_AUTO_UPDATE` (cxt has no telemetry).
- Agent settings panel: two invented lines (`claude_md=`, `AGENTS_MD=`) became
  `cxt settings pull`, the command that applies the team's settings.
- Free plan: "All features" is removed (SSO and domain verification are Enterprise).
- Footer: "Open source under the MIT License." became "The source code is
  open."; the X link is removed (CXTHub has no X account).
- Left as Juice made it, worth a look: "Issue No. 001" and "Git-Native Agent
  Memory" in the issue bar; the lines printed under `cxt setup` and `cxt push`
  are Juice's illustration, not cxt's real output (`cxt push` itself is a real
  command). axe at 375px: a scrollable code region cannot take keyboard focus.

**Technical**

- Both install commands were shown without `https://`, so they would fetch the
  script over plain HTTP first. They now show the full address; the line break
  moved one segment earlier so each line keeps its length. The copy buttons
  already held the right commands.
- Step 2's tag "1 command" became "GitHub App": connecting is done with the
  GitHub App, not a command.
- The price switch opens on "Annual" but showed the monthly prices, and
  switching kept them. Annual now shows $5, $6.67 and $158.33 a month (two
  months free); Monthly shows $6, $8 and $190.
- Free plan, repositories: "1 private repo" became "Any number, private ones
  included", the real plan copy.
- "10 GiB per person included." became "10 GiB per seat on Pro."
- Footer: STATUS is removed (there is no status page); DATA HANDLING became
  REFUND POLICY and COOKIES became ANALYTICS CHOICE, the real legal page and
  footer link (CXTHub sets no cookie).
- Left as Juice made it, worth a look: the FAQ answers "Is CXTHub open source?"
  with "Yes." The plan table scrolls on its own on a phone, and axe flags that
  region as not focusable.
