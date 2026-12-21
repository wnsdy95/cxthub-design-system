# CXTHub component spec, v1

This is the contract for every component the reference screens use. cxthub
copies this file and `tokens/tokens.css` at a pinned commit of this
repository and builds its own components from them.

- **Tokens** are named without their value: `--color-ink`, `--space-4`. The
  value lives only in `tokens/tokens.css`.
- **Reference screens** are the Swiss pages in
  `explorations/2026-12-juice/swiss/`: `landing.html`, `pricing.html`,
  `billing.html`, `app.html` and `graph.html`. They draw every component
  below in both themes. Their class names are given so you can inspect them;
  they are not part of the contract. cxthub names its own classes.
- **Sizes** are in px, as drawn on the reference screens. A spacing on the
  4px grid is its `--space-*` token: 4px `--space-1`, 8px `--space-2`, 12px
  `--space-3`, 16px `--space-4`, 20px `--space-5`, 24px `--space-6`, 32px
  `--space-7`, 40px `--space-8`, 48px `--space-9`, 64px `--space-10`; use
  the token. Off-grid sizes (10px, 14px, 18px padding) are part of the look
  and are kept as they are.
- **Copy** in examples comes from cxthub's
  `frontend/web/src/i18n/locales/en.ts` where it exists.

Contents

1. [Foundations](#1-foundations)
2. [Public header and footer](#2-public-header-and-footer)
3. [App top bar and repository tabs](#3-app-top-bar-and-repository-tabs)
4. [Menu drawer and side menu](#4-menu-drawer-and-side-menu)
5. [Breadcrumb](#5-breadcrumb)
6. [Buttons](#6-buttons)
7. [Links](#7-links)
8. [Text input, search and text area](#8-text-input-search-and-text-area)
9. [Select menu and menu button](#9-select-menu-and-menu-button)
10. [Theme toggle](#10-theme-toggle)
11. [Navigation tabs](#11-navigation-tabs)
12. [Segmented control](#12-segmented-control)
13. [Segment switcher](#13-segment-switcher)
14. [Badges, tags and chips](#14-badges-tags-and-chips)
15. [Status marks](#15-status-marks)
16. [Author and agent marks](#16-author-and-agent-marks)
17. [Commit card](#17-commit-card)
18. [Segment card](#18-segment-card)
19. [Conversation](#19-conversation)
20. [Disclosure](#20-disclosure)
21. [Notices and banners](#21-notices-and-banners)
22. [Command block and copy button](#22-command-block-and-copy-button)
23. [Movable divider](#23-movable-divider)
24. [Show N more](#24-show-n-more)
25. [Pricing: plan cards and comparison table](#25-pricing-plan-cards-and-comparison-table)
26. [Billing: summary, seat stepper, storage meter](#26-billing-summary-seat-stepper-storage-meter)
27. [Sheet](#27-sheet)
28. [Page states: loading, empty, error, no access](#28-page-states-loading-empty-error-no-access)
29. [Commit graph](#29-commit-graph)
30. [What cxthub renders that this spec does not cover yet](#30-what-cxthub-renders-that-this-spec-does-not-cover-yet)
31. [Left to cxthub on purpose](#31-left-to-cxthub-on-purpose)

---

## 1. Foundations

These rules hold for every component. A section below only repeats them where
a component differs.

### Theme

`tokens/tokens.css` states the contract at its top: `data-theme` on `<html>`
(`light`, `dark`, or absent or `auto` to follow `prefers-color-scheme`). The
attribute wins. Every color token is `light-dark()`, so a component never
needs a dark-theme rule of its own. If you find yourself writing one, a token
is missing: add it here instead.

### Surfaces

| Surface | Ground | Text | Secondary text | Rules and edges |
|---|---|---|---|---|
| Paper, the page | `--color-paper` | `--color-ink` | `--color-ink-soft`, then `--color-ink-muted` | `--color-ink` for edges of controls and cards; `--color-hairline` for rules inside a list |
| Panel, a quiet block | `--color-panel` | `--color-ink` | `--color-ink-soft`, `--color-ink-muted` | as paper |
| Ink fill, the selected row or a filled control | `--color-ink` | `--color-paper` | `--color-on-ink-soft` | `--color-paper` |
| Slab, the dark bar a page opens with | `--color-slab` | `--color-on-slab` | `--color-on-slab-soft`, then `--color-on-slab-muted` | `--color-on-slab-muted` for control edges; `--color-slab-rule` for rules |
| Mark, selection only | `--color-mark` | `--color-on-mark` | none | `--color-on-mark` |
| Mark tint, a highlighted row | `--color-mark-tint` | `--color-ink` | `--color-ink-soft` | `--color-ink` |

Every text and UI pair in this table is measured by `scripts/contrast.mjs`
from `tokens/contrast.json` in both themes. A pair that is not in that file
is not allowed until it is added and passes.

### Type

Arimo (`--font-sans`) for what people read; Roboto Mono (`--font-mono`) for
what Git or a terminal prints: shas, branch names, commands, paths, counts in
a transcript, and uppercase section labels. Two weights only:
`--font-weight-regular` and `--font-weight-bold`. Sentence case everywhere
except the mono section label.

| Role | Size | Line height | Letter spacing | Weight |
|---|---|---|---|---|
| Display line (landing and pricing headline, amount due) | `--font-size-72`; at 800px and below `--font-size-43` | `--line-height-72`; `--line-height-43` | `--letter-spacing-display`; `--letter-spacing-display-small` | regular |
| Section heading, page title, price, sheet title | `--font-size-24`; at 800px and below `--font-size-22` | `--line-height-24`; `--line-height-22` | `--letter-spacing-title` | regular on public pages, bold in the app |
| Commit title in the context pane | `--font-size-20` | `--line-height-20` | `--letter-spacing-title` | bold |
| Small title, plan and band titles | `--font-size-18`; `--font-size-20` | `--line-height-18`; `--line-height-20-tight` | `--letter-spacing-text` | bold |
| Body text, public pages | `--font-size-14`; at 800px and below `--font-size-15` | `--line-height-14-tight`; `--line-height-15` | `--letter-spacing-text` | regular |
| Reading text, the conversation | `--font-size-14` | `--line-height-14-read` | `--letter-spacing-ui` | regular |
| Row text in the app (commit subject, segment name) | `--font-size-14` | `--line-height-14` | `--letter-spacing-ui` | bold for a subject, regular for a name |
| App controls, buttons, side menu, notes | `--font-size-13` | `--line-height-13` | `--letter-spacing-ui` | regular |
| Meta line, badge, segmented control | `--font-size-12` | `--line-height-12` | none | regular |
| Command and transcript (mono) | `--font-size-12` | `--line-height-12-read` | none | regular |
| Mono tag and small mono text | `--font-size-11` | `--line-height-11` | none | regular, bold for a branch |
| Section label (mono, uppercase) | `--font-size-11` | `--line-height-label` | `--letter-spacing-label` | bold |

Reading text never runs wider than `--layout-measure`.

### Focus

Focus is always visible and never color alone: a ring of `--focus-width` in
`--color-focus`, drawn with `outline` on `:focus-visible`.

- Outside a control: `outline-offset: var(--focus-offset)`.
- Inside a list row, a chip, or a control filled with ink:
  `outline-offset: var(--focus-offset-inset)`.
- On the slab: `--color-focus-on-slab`.
- On a control filled with `--color-on-slab` (the search field, the chosen
  theme): `--color-mark`, because a soft-white ring would vanish against it.
- On the mark: `--color-on-mark`.
- A focused graph node draws its ring in `--color-focus` (see section 29).

Nothing removes an outline without drawing a ring in its place. A container
that only receives focus by script (the opened drawer) may hide its outline,
because focus moves on at once to something inside it.

### Targets and hover

- Every pointer target is at least `--layout-target-min` square, counting
  its padding. A list row or a chip a finger selects is at least
  `--layout-row-min-height` tall.
- Hover never carries meaning that focus does not also show.
- Hover on a row or a text link underlines the name with a 3px offset. Hover
  on a button inverts it (section 6).

### Disabled

Prefer not to disable. Leave the control on and say what is missing when it
is used, or hide an action the person can never take and say why in a hint.
When a control must be disabled:

- set the `disabled` attribute (or `aria-disabled="true"` when it must stay
  focusable to explain itself);
- draw the text and edge in `--color-ink-muted`; on the slab,
  `--color-on-slab-muted`;
- no hover change, `cursor: not-allowed`;
- keep the label: never swap the words for a disabled look alone.

The seat stepper's end (section 26) is the one disabled control the reference
screens draw.

### Motion

Motion answers an action; nothing moves on its own except a loading state's
words. `--duration-fast` for hover and press, `--duration-base` for a menu or
a disclosure, `--duration-slow` for a drawer or a sheet; `--easing-out` when
something arrives, `--easing-in-out` when it moves within the page. Under
`prefers-reduced-motion: reduce` every duration is 0ms, so never wait for
`transitionend`.

### Icons and the logo

Icons are inline SVG in `currentColor`, `aria-hidden="true"`, next to a word
that says the same thing. A button with no visible word has visually hidden
text (the `.vh` pattern: absolute, 1px, `clip-path: inset(50%)`).

The logo is the traced mark from the reference pages: on paper it is filled
`--color-ink` with the dog cut out, so the dog shows the ground; in the app's
top bar it is filled `currentColor` on the slab. It sits well on the soft
white. cxthub's own `cxt-logo-light-theme.svg` paints a white square behind
the drawing, which shows as a lighter box on `--color-paper`; it needs a
version without that square (the same drawing, not a redraw). The dark-theme
asset is a near-white square and would glare on the dark ground the same way.

---

## 2. Public header and footer

Reference: `landing.html`, `pricing.html` (`.slab`, `.nav-*`, `.band-footer`).

**Anatomy.** The page opens with the slab: the wordmark, four navigation
links, Sign in, Sign up (a filled on-slab button) and the theme toggle, on
one row over a 1px `--color-on-slab` rule. The headline follows on the slab.
The footer is three columns over a 1px ink rule: the wordmark and copyright
line, then two link lists.

**States.**

- Navigation link: default `--color-on-slab`; hover and focus draw a 1px
  underline that grows from the left over `--duration-base`; the current
  page (`aria-current="page"`) is bold with the underline drawn.
- Footer link: hover and focus move it 4px right over `--duration-base`;
  current page bold; a link to another site ends in ↗.

**Tokens.** `--color-slab`, `--color-on-slab`, `--color-on-slab-soft`,
`--color-focus-on-slab`, `--color-paper`, `--color-ink`, `--font-size-14`,
`--line-height-14-tight`, `--letter-spacing-text`, `--duration-base`,
`--easing-out`, `--border-width-hairline`.

**Keyboard and screen reader.** `<header>` holds a `<nav>` with an
`aria-label`; links in reading order. The footer is a `<footer>` with its own
`<nav>` per list. The theme toggle is section 10.

**Breakpoints.** At 1199px and below the navigation links take a full row
under the wordmark and actions. At 800px and below the links sit in two
columns at `--font-size-12`, and the footer's columns stack.

---

## 3. App top bar and repository tabs

Reference: `app.html`, `billing.html` (`.top-bar`, `.repo-tabs`).

**Anatomy.** A slab bar, `--layout-top-bar-height` tall, inside
`--layout-max-width`:

1. menu button (three lines and the word Browse) that opens the side menu;
2. logo and the wordmark CXTHub;
3. breadcrumb: owner / repository and a visibility badge (sections 5, 14);
4. search field (section 8), between 240px and 380px wide;
5. theme toggle (section 10);
6. create menu: a + icon button (section 9);
7. account menu: a 10px `--color-on-slab` square and the person's name.

Under it, on the same slab over a `--color-slab-rule` line, the repository
tabs (section 11).

**States.** Icon buttons and the menu button: default 1px inset edge in
`--color-on-slab-muted`; hover and open invert to `--color-on-slab` ground
with `--color-slab` text; the menu button's edge turns `--color-on-slab`
while the menu is open (`aria-expanded="true"`). Focus as on the slab.

**Tokens.** `--color-slab`, `--color-on-slab`, `--color-on-slab-soft`,
`--color-on-slab-muted`, `--color-slab-rule`, `--color-focus-on-slab`,
`--color-mark`, `--layout-top-bar-height`, `--layout-max-width`,
`--font-size-13`, `--line-height-13`, `--font-size-11`, `--font-mono`.

**Keyboard and screen reader.** `<header>` with the menu button first.
The menu button has `aria-expanded` and `aria-controls` pointing at the side
menu. The search field sits in `role="search"`. The account menu's summary
reads the name, then visually hidden ", Profile menu".

**Breakpoints.** At 1199px and below the menu button opens a drawer (section
4). At 960px and below the words Browse, CXTHub and the owner are visually
hidden (still read), the account menu shrinks to its square in a 30px box,
the theme toggle moves to the right end of the search row, and the search
field takes its own row under the bar.

---

## 4. Menu drawer and side menu

Reference: `app.html` (`.menu`, `.side-*`, `.scrim`, `.menu-close`).

**Anatomy.** The side menu is a column `--layout-menu-width` wide with a 1px
ink edge on its right. It holds sections, each with a mono section label and
a list:

- views (All sessions, Waiting);
- on hold: the commits not pushed yet, as a card with a 1px ink edge (title,
  sha and branch, agent mark) and the hint "Only you see these. They open to
  the team when you push.";
- worktrees, branches (each with its lane swatch), pull requests (number,
  title, state badge);
- the setup address with a copy button (section 22).

**States.**

- Item: default; hover underlines the title; focus ring inset.
- Chosen item (a branch or pull request that marks rows in the graph):
  `--color-mark` ground, `--color-on-mark` text, bold title, a 3px
  `--color-on-mark` bar on its left.
- Empty section: say in one line what would appear there and how it gets
  there; never leave a heading over nothing.
- No access: the menu keeps only the setup section.

At 1199px and below the side menu is a drawer:

- closed at first, opened by the menu button;
- fixed to the left, `--layout-drawer-width` wide, at `--z-drawer`, over a
  `--color-scrim` scrim one layer below;
- slides in from the left over `--duration-slow` with `--easing-out`; at
  once under reduced motion;
- a Close button (1px ink edge) at its top right.

**Tokens.** `--color-paper`, `--color-ink`, `--color-ink-soft`,
`--color-mark`, `--color-on-mark`, `--color-scrim`, `--layout-menu-width`,
`--layout-drawer-width`, `--z-drawer`, `--duration-slow`, `--easing-out`,
`--font-size-13`, `--line-height-13`, `--font-size-11`, `--line-height-label`,
`--letter-spacing-label`, `--border-width-hairline`, `--border-width-edge`.

**Keyboard and screen reader.**

- `<nav aria-label="...">` with one `<section aria-labelledby>` per group;
  items are links, or labels of radios when choosing marks the graph.
- Opening the drawer moves focus into it. Escape, the Close button or a click
  on the scrim closes it and returns focus to the menu button. The button's
  `aria-expanded` follows.
- Above 1199px the menu stays open or closed as the person last left it
  (cxthub decides where that is remembered).
- Without script the menu renders below the work area, open.

**Breakpoints.** Above 1199px: a column beside the work area. 1199px and
below: the drawer.

---

## 5. Breadcrumb

Reference: `app.html` (`.repo-crumb`).

**Anatomy.** Owner, a slash, repository name (bold), visibility badge
(section 14). On the slab.

**States.** Each part is a link; hover underlines; the repository name is
the current page and is not a link when you are on its main view.

**Tokens.** `--color-on-slab`, `--color-on-slab-soft`, `--font-size-14`,
`--line-height-14`, `--font-weight-bold`.

**Keyboard and screen reader.** `<nav aria-label="Breadcrumb">` with an
ordered list; the current part has `aria-current="page"`. The slash is
`aria-hidden`.

**Breakpoints.** At 960px and below the owner and slash are visually hidden;
the repository name stays.

---

## 6. Buttons

Reference: `app.html` (`.btn-*`), `pricing.html` and `billing.html`
(`.btn-white`, `.btn-line`, `.quiet`).

Square corners (`--radius-none`), no shadow. A button's words say exactly
what happens ("Fork from this commit", "Change seats at PayPal"). One primary
button per view or region.

| Kind | Use | Default | Hover |
|---|---|---|---|
| Primary | the one action of a view or region | `--color-ink` ground, `--color-paper` text, 1px ink edge | inverts: paper ground, ink text |
| Secondary | the other actions | `--color-paper` ground, `--color-ink` text, 1px inset ink edge | inverts: ink ground, paper text |
| On slab | the action on the slab (Sign up) | `--color-on-slab` ground, `--color-slab` text | inverts, with a 1px `--color-on-slab` edge |
| Line | a full-width choice in a list (Start for free, plan choice) | paper ground, 1px ink edge, text left | inverts |
| Quiet | a way out next to a primary (Keep 6 seats) | text only, underlined | underline grows to 2px |
| Icon | an action shown by an icon alone (+) | 30px square, 1px inset edge | inverts |

Sizes: default 30px tall, 5px by 10px padding, `--font-size-13`; small 26px,
4px by 8px, `--font-size-12`; large (page states, public pages) 36px,
8px by 14px, `--font-size-14`. All keep `--layout-target-min`.

**A destructive action** (Cancel subscription) is a line or secondary button
whose words name what is lost; it is not red. Its sheet says what stays
(section 27).

**States.**

- hover: as in the table, over `--duration-fast`;
- focus-visible: ring outside, `--focus-offset`;
- active (pressed): same as hover;
- selected (a button that stays on, like Set as compare base when set): ink
  fill, as a chosen segment (section 12);
- disabled: section 1;
- loading: keep the width, replace the words with the action in progress
  ("Saving&hellip;"), set `aria-busy="true"`, ignore further presses; no
  spinner.

**Tokens.** `--color-ink`, `--color-paper`, `--color-slab`, `--color-on-slab`,
`--color-focus`, `--color-focus-on-slab`, `--border-width-hairline`,
`--radius-none`, `--font-size-12`, `--font-size-13`, `--font-size-14`,
`--line-height-13`, `--line-height-14-tight`, `--duration-fast`,
`--layout-target-min`.

**Keyboard and screen reader.** `<button type="button">` for actions,
`<a>` for navigation even when it looks like a button. A radio or checkbox
drawn as a button is a `<label>` around a visually hidden input; the focus
ring goes on the label.

**Breakpoints.** At 600px and below a page's primary action may take the full
width. Sizes do not change.

---

## 7. Links

**Anatomy and states.**

- **Inline link** in text: `--color-ink`, underlined with a 3px offset;
  hover thickens the underline to 2px. Never colored.
- **Navigation link**: sections 2 and 11.
- **Back link** (phones, the context pane): ← Back to commits, a full-width
  row 44px tall with a 1px ink rule under it.
- **Link to another site**: ends in ↗ and opens in the same tab unless the
  person asked otherwise.
- **Visited**: no separate style.

**Tokens.** `--color-ink`, `--color-focus`, `--font-size-14`,
`--layout-row-min-height`, `--border-width-hairline`.

**Keyboard and screen reader.** The accessible name contains the visible
words (WCAG 2.5.3). A link that only shows a short id (a session id) adds
visually hidden words before it ("Session").

**Breakpoints.** The back link appears only at 960px and below (section 23).

---

## 8. Text input, search and text area

Reference: `app.html` (`.search-input`, `.note-form textarea`).

**Anatomy.** A visible `<label>` above, the field, then a hint in
`--color-ink-soft` under it.

- Field on paper: 1px `--color-ink` edge, `--color-paper` ground,
  `--color-ink` text, `--font-size-14`/`--line-height-14`, 8px by 10px
  padding, at least 36px tall, square corners. A text area grows downward
  (`resize: vertical`).
- Search on the slab: filled `--color-on-slab`, `--color-slab` text,
  `--font-size-13`, 32px tall, placeholder in `--color-slab-rule`.

**States.**

- placeholder: an example of the input, never the label;
- hover: no change;
- focus-visible: ring outside at `--focus-offset` (on the slab, the search
  field's ring is `--color-mark` at offset 0);
- disabled: section 1;
- error: the edge stays ink; a line under the field in `--status-bad-text`
  starts with the word "Error" (or what is wrong) and says how to fix it,
  linked with `aria-describedby`; `aria-invalid="true"`;
- read only: no edge, `--color-panel` ground.

**Tokens.** `--color-ink`, `--color-paper`, `--color-panel`,
`--color-ink-soft`, `--color-on-slab`, `--color-slab`, `--color-slab-rule`,
`--color-focus`, `--color-mark`, `--status-bad-text`,
`--border-width-hairline`, `--radius-none`, `--font-size-13`,
`--font-size-14`, `--line-height-14`.

**Keyboard and screen reader.** Native input behaviour. The hint and any
error are tied to the field with `aria-describedby`. Notes say "Known secret
formats are masked before the note is stored." before saving.

**Breakpoints.** Fields take the width of their column, up to 560px for a
form. At 600px and below the top bar's search takes its own row.

---

## 9. Select menu and menu button

### Select menu

No reference screen draws a select yet; cxthub uses `<select>` in 14 places
(locale, roles, filters). It is the native element, styled as the text input,
so the keyboard and screen-reader behaviour is the platform's:

- 1px `--color-ink` edge, `--color-paper` ground, `--color-ink` text,
  `--font-size-14`, 36px tall, 8px by 10px padding, room on the right for a
  chevron;
- `appearance: none`, with the chevron drawn as an inline SVG background in
  `--color-ink` (a 10px by 6px open V, 1.5px stroke);
- states as the text input; the open list is the platform's own.

**Tokens.** As the text input.

**Keyboard and screen reader.** Native: Space or Alt+Down opens, arrows move,
typing jumps, Enter chooses, Escape closes. A visible `<label>`.

### Menu button

Reference: `app.html` and `billing.html` (`details.dd`): the create menu (+)
and the account menu.

**Anatomy.** A button (the `<summary>`) and a list of links under it:
`--color-paper` ground, 1px ink edge, at least 220px wide, 6px below the
button, aligned to its right edge when it sits at the right of the bar, at
`--z-menu`. Items are 8px by 14px, `--font-size-13`.

**States.** Item hover and focus: ink fill, paper text. Button open: as hover
(section 3).

**Tokens.** `--color-paper`, `--color-ink`, `--color-focus`, `--z-menu`,
`--border-width-hairline`, `--font-size-13`, `--line-height-13`.

**Keyboard and screen reader.** A disclosure, not an ARIA menu: Enter or
Space on the button opens and closes it; Tab moves through the links; Escape
closes it and returns focus to the button. The items are plain links, read
as a list. The button says what it opens ("Create new", visually hidden next
to the +).

**Breakpoints.** None; the list stays inside the viewport at 375px.

---

## 10. Theme toggle

Reference: every page (`fieldset.theme`).

**Anatomy.** A fieldset with the legend "Theme" (visually hidden) and three
radios drawn as one mono segmented control: Auto, Light, Dark. On the slab:
1px `--color-on-slab-soft` edge; the chosen one filled `--color-on-slab` with
`--color-slab` text, bold.

**States.** Default Auto. Focus ring `--color-mark`, inset (the chosen one is
filled with on-slab). Choosing writes `data-theme` on `<html>` (or removes it
for Auto) at once; the page does not reload or animate.

**Tokens.** `--color-on-slab`, `--color-on-slab-soft`, `--color-slab`,
`--color-mark`, `--font-mono`, `--font-size-12`, `--line-height-12`,
`--focus-offset-inset`.

**Keyboard and screen reader.** A radio group: Tab reaches the chosen radio,
arrows move and choose. Read as "Theme, Auto, radio button, 1 of 3".

**Breakpoints.** None; it stays in the bar at 375px.

---

## 11. Navigation tabs

Reference: `app.html` (`.repo-tabs`): Sessions, Code repositories 1,
Members 4, Settings.

**Anatomy.** Links in a row on the slab under a `--color-slab-rule` line,
24px apart, each with an optional mono count. These are pages, not ARIA tabs.

**States.**

- default `--color-on-slab-muted`;
- hover `--color-on-slab`;
- current page (`aria-current="page"`) `--color-on-slab`, bold, with a 2px
  `--color-on-slab` bar along its bottom;
- focus ring `--color-focus-on-slab`.

**Tokens.** `--color-on-slab`, `--color-on-slab-muted`, `--color-slab-rule`,
`--color-focus-on-slab`, `--font-size-13`, `--line-height-13`,
`--letter-spacing-ui`, `--font-size-11`, `--font-mono`,
`--border-width-strong`.

**Keyboard and screen reader.** `<nav aria-label="Repository">` with links;
Tab moves between them. Counts are part of the link's name.

**Breakpoints.** The row scrolls sideways without a scrollbar when it does
not fit; the current tab is scrolled into view. At 960px and below the gap
is 20px.

---

## 12. Segmented control

Reference: `app.html` (`.seg-group`: Conversation only, Prompts only,
Everything), `pricing.html` and `billing.html` (`.seg`: monthly or yearly
prices, the page-state switch).

**Anatomy.** A fieldset with a 1px ink edge holding two to five radios drawn
as joined buttons with 1px ink rules between them. A legend names the choice
(visually hidden when a heading beside it already does).

**States.** Default paper ground, ink text. Chosen: ink fill, paper text,
bold. Hover: underline. Focus: ring outside, `--focus-offset`. The control
changes what the region shows at once; it never submits.

**Tokens.** `--color-ink`, `--color-paper`, `--color-focus`,
`--border-width-hairline`, `--font-size-12`, `--line-height-12`,
`--letter-spacing-ui`.

**Keyboard and screen reader.** A radio group (as section 10).

**Breakpoints.** At 960px and below the app's control drops from 10px to
8px of padding a side. If it no longer fits, it wraps under its heading.

---

## 13. Segment switcher

Reference: `app.html` (`.segsw-*` in `swiss.css`), drawing rules in
`graph.html` (Segment switcher).

**Anatomy.** Under the heading "Segments at this commit (N)", one row per
segment:

- agent mark and agent name (section 16), mono;
- segment name (the title of the session's part);
- where it ran ("alex's computer 2");
- meta: "Segment 2 of 3", command count, time range.

When a commit has one segment the row is shown without the list (`.segsw-solo`:
no edge, no selection). Under the list, the chosen segment's card (section
18), then its conversation (section 19).

**States.**

- default: rows separated by `--color-hairline`, at least
  `--layout-row-min-height` tall;
- hover: the name underlines; the commits this segment covers are tinted
  `--color-mark-tint` in the graph;
- focus-visible: ring inset; the same commits are tinted;
- selected (`aria-selected="true"`): a 4px ink bar on its left
  (`--shadow-selected`) and a bold name;
- no content (a segment with no conversation to show): the row stays, never
  hidden; its meta ends in a dashed badge, "no conversation", and the panel
  says why;
- more than four: the first four show, then "Show N more" (section 24);
- loading, error: section 28, inside the pane.

**Tokens.** `--color-ink`, `--color-ink-soft`, `--color-hairline`,
`--color-mark-tint`, `--color-focus`, `--color-paper`, `--shadow-selected`,
`--border-width-bar`, `--layout-row-min-height`, `--font-mono`,
`--font-size-11`, `--font-size-12`, `--font-size-14`, `--line-height-14`,
`--letter-spacing-ui`, `--letter-spacing-label`.

**Keyboard and screen reader.**

- `role="tablist"` with `aria-orientation="vertical"`, labelled by the
  heading; each row is `role="tab"` with `aria-selected` and `aria-controls`
  pointing at the panel (`role="tabpanel"`).
- One row is in the tab order (roving `tabindex`).
- Up and Down (and Left and Right) move focus, wrapping; Home and End go to
  the first and last.
- Enter or Space chooses: activation is manual, because choosing loads the
  conversation.
- Each row reads as one sentence: hidden commas join the parts ("Claude Code,
  Make retries safe to repeat, alex's computer 2, Segment 2 of 3, 41
  commands, ...").
- The chosen segment is part of the address, so Back returns to it.

**Breakpoints.** At 600px and below the list becomes a row of chips that
scrolls sideways (`scroll-snap-type: x proximity`):

- each chip shows the agent mark, the name (cut with an ellipsis at 15em)
  and "Segment N of M";
- 1px ink edge; the chosen chip is an ink fill with paper text, and its
  focus ring moves outside;
- every chip is shown, so there is no "Show N more";
- the keyboard pattern stays the same.

---

## 14. Badges, tags and chips

Reference: `swiss.css` (`.b`, `.cg-branch`, `.cg-rel`), `app.html` (`.tag`,
`.graph-filter-pill`, `.repo-visibility`, `.n`).

| Kind | Look | Use |
|---|---|---|
| Badge | 1px ink edge, paper ground, `--font-size-12`, 1px by 6px padding | a short state in words: merged, open, Squash-merged #40 |
| Status badge | status text, bg and edge (section 15) | "not on the remote", "only you", "PayPal refused the payment" |
| Pending badge | a status badge with a dashed edge (`--border-style-pending`) | not on the remote yet |
| Mark badge | `--color-mark` ground, `--color-on-mark` text and edge, bold | the chosen thing: "base" in a compare |
| Tag | 1px ink edge, mono `--font-size-11`, 1px by 5px | a fact about a row: "same segment" |
| Branch label | a tag with a 7px lane swatch before the name, bold | a branch name in a row |
| Branch head label | the branch label as an ink fill (`-on-ink` lane colors) | the newest commit of a branch |
| Relation label | a tag; dotted edge (`--border-style-link`) when the link is not a Git parent | "Rebased as e4f5a6b", "cherry-picked" |
| Count | mono `--font-size-11`, regular, after a word | Members 4, Segments at this commit (3) |
| Visibility badge | mono, uppercase, 1px `--color-on-slab-muted` edge on the slab | public, private |
| Filter chip | `--color-mark` ground, mono, the marked thing's name, then a Clear control in a 1px `--color-on-mark` edge | a branch or pull request marking the graph |

**States.** Badges, tags and counts are static. A filter chip's Clear
control inverts on hover and takes a `--color-on-mark` focus ring. A chip that
selects is the segment switcher's phone form (section 13).

**Tokens.** `--color-ink`, `--color-paper`, `--color-mark`,
`--color-on-mark`, `--color-on-slab-muted`, `--color-on-slab-soft`,
`--status-*`, `--lane-*`, `--lane-*-on-ink`, `--graph-label-*`,
`--border-style-pending`, `--border-style-link`, `--font-mono`,
`--font-size-11`, `--font-size-12`.

**Keyboard and screen reader.** Badges and tags are text, read in order.
A shape or color alone never carries the meaning: the words do. The filter
chip says what is marked ("Pull request #7") and Clear removes the mark; in
the reference it is the "none" radio of the marking group.

**Breakpoints.** None; long names wrap (`overflow-wrap: anywhere`).

---

## 15. Status marks

**Anatomy.** Four levels, each a text color, a background and an edge:
`--status-info-*`, `--status-ok-*`, `--status-warn-*`, `--status-bad-*`
(`-text`, `-bg`, `-edge`). They appear as a status badge (section 14), a
notice (section 21) or the error line of a field (section 8).

**Rules.**

- Always with a word: "Error", "Paid", "Short of seats", "not on the
  remote". Never a dot or a color alone.
- Status text sits on its own background or on paper, never on the slab or
  the ink fill.
- The mark yellow is selection, not a warning. A warning uses
  `--status-warn-*`.
- Use the fewest levels that say it; most rows have no status at all.

**Tokens.** `--status-info-text`, `--status-info-bg`, `--status-info-edge`,
and the same for ok, warn and bad.

**Keyboard and screen reader.** A status that appears after an action is in
a `role="status"` region (polite); a failure that stops the person is
`role="alert"`.

---

## 16. Author and agent marks

**Anatomy.**

- **Agent mark**: a 6px square in `--agent-claude` or `--agent-codex`, 6px
  before the agent's name in mono ("Claude Code", "Codex"). The name is
  always written; the square only helps the eye.
- **Author**: the person's name as plain text ("alex"); in the top bar's
  account menu, a 10px `--color-on-slab` square before the name.
- **Where it ran**: "alex's computer 2", in `--color-ink-soft`.

**States.** None. On an ink fill the agent squares keep their color (they
hold 3:1 on ink); on a mark-tint row they add a 1px ink ring.

**Tokens.** `--agent-claude`, `--agent-codex`, `--color-ink`,
`--color-ink-soft`, `--color-on-slab`, `--font-mono`, `--font-size-11`.

**Keyboard and screen reader.** The square is decorative (a `::before`); the
name is read.

---

## 17. Commit card

Reference: `app.html` (`.commit-row`), `landing.html` (`.cxg-row`), drawing
rules in `graph.html`.

**Anatomy.** One row of the commit list, with the graph rail on its left
(section 29):

1. subject (bold) and short sha (mono, right);
2. tags: branch labels, relation labels, status badges;
3. meta: author, time, "on retry-queue";
4. sessions: segment count and agent marks ("3 segments", "Claude Code on a
   computer", "Codex").

A one-line row is `--graph-row-height`; a two-line row
`--graph-row-height-two-line`. Rows are separated by `--color-hairline`.
Commits not pushed yet sit in their own band at the top, headed "Committed,
not pushed yet" with an "only you" badge.

**States.**

- hover: the subject underlines;
- focus-visible: ring inset; the node's ring turns `--color-focus`;
- selected (the commit shown in the context pane): ink fill, paper text,
  `--color-on-ink-soft` meta, lanes switch to their `-on-ink` colors, tags
  invert;
- highlighted (marked by a branch, a pull request or the hovered segment):
  `--color-mark-tint` ground, a 3px ink bar on the left, and a 1px ink ring
  on the node;
- compare base: a mark badge "base";
- pending (not pushed): dashed node, the badge "not on the remote";
- empty list: section 28.

**Tokens.** `--color-ink`, `--color-paper`, `--color-on-ink-soft`,
`--color-ink-soft`, `--color-hairline`, `--color-mark-tint`,
`--color-focus`, `--lane-*`, `--lane-*-on-ink`, `--graph-row-height`,
`--graph-row-height-two-line`, `--graph-node-*`, `--border-width-edge`,
`--font-size-14`, `--line-height-14`, `--font-size-12`, `--font-size-11`,
`--font-mono`.

**Keyboard and screen reader.**

- Each row is one link to the commit; Tab moves row to row.
- It reads as one sentence: hidden commas join subject, sha, tags, meta and
  sessions. The rail is `aria-hidden`; everything it shows is also in words.
- The selected row has `aria-current="true"`.

**Breakpoints.** At 960px and below the list takes the full width, a row
opens the commit in place of the list (section 23), and the left padding for
the rail drops from 96px to 92px.

---

## 18. Segment card

Reference: `app.html` (`.segd`, `.summary-block`).

**Anatomy.** Under the segment switcher, the chosen segment's facts, each a
mono label and a value:

- SESSION: the session id (a link), when it started, record and command
  counts, sub-sessions;
- WHY IT ENDS HERE: "linked by the printed commit number";
- SUB-SESSIONS SPAWNED IN THIS SEGMENT: links, each with its record count;
- SUMMARY AT THIS COMMIT: a disclosure (section 20);
- for a copied segment: "copy of 5b0e1d7a93" in the meta.

Commit actions sit above it in the context pane's header: the commit title,
sha, author and time, branch label and pull request, then Fork from this
commit (primary) and Set as compare base (secondary, a toggle).

**States.** Default; a label with nothing to show is left out, never shown
empty; loading and error as section 28, inside the card's place.

**Tokens.** `--color-ink`, `--color-ink-soft`, `--font-mono`,
`--font-size-11`, `--line-height-label`, `--letter-spacing-label`,
`--font-size-13`, `--line-height-13`, `--font-size-20`, `--line-height-20`,
`--letter-spacing-title`.

**Keyboard and screen reader.** A `<dl>`; each label is a `<dt>`. The
segment's panel is labelled by its tab.

**Breakpoints.** At 600px and below the card also shows the segment's meta
line (where it ran, "Segment N of M", commands, time), because the chips
hide it.

---

## 19. Conversation

Reference: `app.html` (`.conv`, `.turn`, `.work-disclosure`,
`.subagent-card`, `.commit-cut`, `.masked-secret`).

**Anatomy.** Under a sticky toolbar (the label SESSION and the segmented
control Conversation only, Prompts only, Everything):

- **Segment edge**: a dashed box at the top, "Segment 2 &middot; Show from
  the beginning", sha on the right.
- **Turn**: the speaker in mono bold ("user" as an ink-filled tag; "Claude"
  with the agent mark), then reading text (`--line-height-14-read`, at most
  `--layout-measure`).
- **Work disclosure**: "Show the work before this answer (4 steps)", a mono
  underlined toggle; the steps open as a mono list behind a 2px ink rule.
- **Sub-agent card**: a 1px ink box, "Asked a sub-agent" and its type, the
  prompt, and "Open the sub-session", which opens its transcript.
- **Commit cut**: a full-width rule where the commit was printed, with its
  title and sha (`role="note"`).
- **Masked value**: a secret removed before upload, shown as an ink-filled
  mono span: "{this is deleted by security policy}".

**States.**

- "Everything" opens every work disclosure and sub-agent card; "Prompts
  only" hides the answers.
- A turn the person interrupted, a failed step, a compaction and an
  attachment are not drawn yet (section 30).
- Loading, empty ("No conversation in this segment") and error: section 28.

**Tokens.** `--color-ink`, `--color-paper`, `--color-ink-soft`,
`--color-hairline`, `--agent-*`, `--font-sans`, `--font-mono`,
`--font-size-14`, `--line-height-14-read`, `--font-size-12`,
`--line-height-12-read`, `--font-size-11`, `--layout-measure`,
`--border-width-strong`, `--border-style-pending`, `--z-sticky`.

**Keyboard and screen reader.**

- Each turn is an `<article>` labelled by its speaker.
- Disclosures are checkboxes (or `<details>`) with the step count in their
  name.
- The masked value is read as its words.
- The commit cut is a note, so it is announced as a boundary.

**Breakpoints.** The toolbar wraps: when the pane is narrow, the segmented
control drops under its label.

---

## 20. Disclosure

Reference: `app.html` (SUMMARY AT THIS COMMIT, Fork's command),
`billing.html` (`details.checkout`).

**Anatomy.** A `<summary>` (a mono uppercase label after a small
right-pointing triangle that points down when open, or a secondary button),
and the body under it.

**States.** Closed by default unless the person opened it before. Open: the
marker turns. Hover underlines a text summary. Focus ring outside.

**Tokens.** `--color-ink`, `--color-focus`, `--font-mono`, `--font-size-11`,
`--line-height-label`, `--letter-spacing-label`, `--duration-base`.

**Keyboard and screen reader.** Native `<details>`: Enter or Space toggles;
read as expanded or collapsed.

**Breakpoints.** None.

---

## 21. Notices and banners

Reference: `swiss.css` (`.note`, `.note-info` and others), `app.html`
(`.compare-bar`, `.state-note`), `billing.html` (`.notice`).

**Anatomy.**

- **Note**: a bold title word, then text; 1px edge with a 4px left edge
  (`--border-width-bar`); 12px by 16px padding. Neutral: ink edge on paper.
  With a status: that level's edge, bg and title color.
- **Notice** (billing, a statement about the plan): a 3px ink left edge and
  1px ink rules above and below, 16px padding, with its actions in a row
  under the text.
- **Banner** (the compare bar): a full-width row under the top bar with a
  1px ink rule, a mono label (COMPARE), the state in words and its actions;
  `role="status"`.

**States.** Static; a dismissible notice has a Close button (secondary,
small) and does not come back for the same fact.

**Tokens.** `--color-ink`, `--color-paper`, `--status-*`,
`--border-width-bar`, `--border-width-edge`, `--border-width-hairline`,
`--font-size-13`, `--line-height-13`, `--font-size-14`,
`--line-height-14-tight`.

**Keyboard and screen reader.** A note is `role="note"` when it explains;
`role="status"` when it reports a change; `role="alert"` only when it stops
the person (a failed payment). The title word is part of the text, never
color alone.

**Breakpoints.** Actions wrap under the text at 600px and below.

---

## 22. Command block and copy button

Reference: `app.html` (`pre.cmd`, the setup address with Copy),
`landing.html` (`.term-cmd`).

**Anatomy.** A `<pre><code>` with a 1px ink edge, 10px by 12px padding, mono
`--font-size-12`/`--line-height-12-read`, wrapping (`pre-wrap`, breaks
anywhere), at most 720px wide. A copy button (secondary, small) sits next to
the address or under the block.

**States.**

- Copy: the button reads "Copy"; after copying it reads "Copied" with a
  check mark (en.ts `copied`) until the content changes.
- Without clipboard access the button is not shown: the text can still be
  selected.
- Failure: the button keeps "Copy" and a status line says to select the text.

**Tokens.** `--color-ink`, `--color-paper`, `--font-mono`, `--font-size-12`,
`--line-height-12-read`, `--border-width-hairline`.

**Keyboard and screen reader.** The block is plain text, selectable. The
copy button's name includes what it copies when there are several ("Copy the
setup address"); the result is announced through `role="status"`.

**Breakpoints.** None; long commands wrap.

---

## 23. Movable divider

Reference: `app.html` (`.split`).

**Anatomy.** A 1px ink line between the commit list and the context pane,
with a 5px by 32px ink handle in the middle and a 13px wide invisible grab
area. The graph column never gets narrower than `--graph-column-min-width`;
the context pane never narrower than `--layout-pane-min-width`. The split
starts at `--layout-split-default` percent.

**States.**

- hover, drag and focus: the handle grows to 7px by 48px with a 2px paper
  halo;
- focus-visible: ring outside at 3px;
- double-click: back to the default split.

**Tokens.** `--color-ink`, `--color-paper`, `--color-focus`,
`--graph-column-min-width`, `--layout-pane-min-width`,
`--layout-split-default`.

**Keyboard and screen reader.**

- `role="separator"`, focusable, `aria-orientation="vertical"`,
  `aria-controls` naming both panes, `aria-valuenow` in percent with
  `aria-valuemin` and `aria-valuemax`.
- Left and Right move it 2 percent (10 with Shift); Home and End go to the
  limits; Enter goes back to the default.
- The label says what it resizes ("Resize the commits and the session").

**Breakpoints.** At 960px and below there is no divider: the list and the
commit are two views, with a back link (section 7) in the commit view.

---

## 24. Show N more

Reference: `app.html` (`.segsw-more`).

**Anatomy.** A secondary small button after a cut list: "Show {count} more"
(en.ts `showMore`). For a list that loads from the server: "Load more"
(en.ts `loadMore`).

**States.**

- default;
- after the press: the rest of the list shows, the button goes away, and
  focus moves to the first row that appeared;
- loading (Load more): section 6;
- nothing more: no button.

**Tokens.** As a secondary button.

**Keyboard and screen reader.** `aria-expanded` and `aria-controls` point at
the list. Focus moves to the first new row so a keyboard user keeps their
place.

**Breakpoints.** In the segment switcher's chips form (600px and below)
every chip shows, so the button is not drawn.

---

## 25. Pricing: plan cards and comparison table

Reference: `pricing.html` (`.plans`, `.plan`, `.cmp`).

**Anatomy.**

- **Plan card**: a column between 1px ink rules. It holds:
  - the plan name (section heading);
  - one line on who it is for;
  - the price at `--font-size-24` with its unit smaller;
  - the plan's action (a line button);
  - mono labels over lists of what it includes.

  The monthly or yearly prices come from a segmented control.
- **Comparison table**: a `<table>` at least 760px wide, inside a region that
  scrolls sideways.
  - Column heads are the plans; row heads are bold; group rows are mono
    uppercase labels.
  - "No" or "not included" is written in `--color-ink-muted`.
  - Cells are 14px 16px 14px 0, with 1px ink rules between rows.

**States.** Hover and focus on a line button invert it. The plan the person
is on is not drawn on the reference screens; when cxthub shows it, it uses a
mark badge by the plan's name (the chosen thing) and drops that card's
action.

**Tokens.** `--color-ink`, `--color-paper`, `--color-ink-muted`,
`--color-mark`, `--color-on-mark`, `--font-size-24`, `--line-height-24`,
`--letter-spacing-title`, `--font-size-14`, `--line-height-14`,
`--font-mono`, `--font-size-11`, `--letter-spacing-label`,
`--border-width-hairline`.

**Keyboard and screen reader.**

- Each card is a `<section>` labelled by its name.
- The table has `<th scope>` on both axes; an empty corner cell holds
  visually hidden words ("Plan feature").
- The scrolling region is `role="region"`, focusable, with a label ("Table of
  what each plan includes"), so it scrolls with the arrow keys.

**Breakpoints.** Four cards in a row above 1100px; two by two at 1100px and
below; one column, each card between ink rules, at 800px and below. The table
keeps its width and scrolls.

---

## 26. Billing: summary, seat stepper, storage meter

Reference: `billing.html` (`.sumline`, `.total`, `.stepper`, `.meter`,
`.repo-list`).

**Anatomy.**

- **Summary rows**: a label and a mono amount, ending in the amount due at
  the display size.
- **Seat stepper**: a 1px ink box, 44px tall: − (44px), the count (56px,
  mono `--font-size-18`, between 1px ink rules), + (44px).
  - Built from radios so it works without script.
  - The change and its price show under it in an `aria-live="polite"`
    region, with its actions: Change seats at PayPal (primary) and Keep 6
    seats (quiet).
- **Storage meter**: a 16px bar in a 1px ink box.
  - The used part is ink; parts of the total are told apart by
    `--color-ink-soft` and `--color-ink-muted` fills, with a key in words.
  - "21.4 GiB of 60 GiB" is written beside it.
- **Repository list**: name (mono), plan, hint, and a meter for each private
  repository.

**States.**

- Stepper: the − at the lowest allowed count is disabled (`--color-ink-muted`,
  no hover). Hover on − or + inverts it. Focus: ring around the whole stepper
  at 3px.
- Meter: at the limit, a status note says what stops ("take no new uploads")
  and what stays ("Nothing stored is deleted").
- Short of seats, payment refused, loading, not available, no access: notes
  and page states (sections 21, 28).

**Tokens.** `--color-ink`, `--color-paper`, `--color-ink-soft`,
`--color-ink-muted`, `--color-focus`, `--status-*`, `--font-mono`,
`--font-size-14`, `--font-size-18`, `--line-height-18`, `--font-size-72`,
`--line-height-72`, `--letter-spacing-display`, `--font-size-43`,
`--line-height-43`, `--layout-row-min-height`, `--border-width-hairline`.

**Keyboard and screen reader.**

- The stepper is a radio group with the legend "Seats for acme-labs"; arrows
  change the count; each radio is named "6 seats".
- The meter is `role="meter"` with `aria-valuemin`, `aria-valuemax`,
  `aria-valuenow` and `aria-valuetext` ("21.4 GiB of 60 GiB").

**Breakpoints.** At 980px and below the summary's figures sit two by two.
At 800px and below the page's side column moves above the content, each row
stacks its heading over its body, and the amount due uses `--font-size-43`.

---

## 27. Sheet

Reference: `billing.html` (`dialog.slip`: Cancel the subscription?).

**Anatomy.** A centred box at most 560px wide (32px less than the viewport),
with a 1px ink edge, 32px padding and `--color-paper` ground, over a
`--color-scrim` backdrop at `--z-sheet`. It holds:

- a title at `--font-size-24`, asked as a question;
- what happens, as a `<dl>`: until when, after that, always;
- two buttons. The action keeps its words and is a line button ("Cancel
  subscription"); the way out is the primary button and says what stays
  ("Keep Pro").

**States.** Opens over `--duration-slow` with `--easing-out` (at once under
reduced motion). Scrolls inside itself when taller than the viewport.

**Tokens.** `--color-paper`, `--color-ink`, `--color-scrim`, `--z-sheet`,
`--font-size-24`, `--line-height-24`, `--letter-spacing-title`,
`--duration-slow`, `--easing-out`, `--border-width-hairline`.

**Keyboard and screen reader.**

- A modal `<dialog>` (or `popover`) labelled by its title.
- Focus moves into it on open, to the way out (`autofocus`). Tab stays
  inside.
- Escape closes it, and focus returns to the button that opened it.
- Use it in place of the browser's `confirm()`.

**Breakpoints.** It is never wider than the viewport less 16px a side. At
800px and below its padding is 24px by 16px.

---

## 28. Page states: loading, empty, error, no access

Reference: `app.html` (`.state-view`, `.pane-state`, the page-state
switch), `billing.html` (`.state-loading`, `.state-error`, `.state-denied`).

Each state replaces the content of the region it belongs to (a page, a pane,
a card) and keeps the region's heading, so the person knows where they are.

**Loading**

- The region has `aria-busy="true"` and a `role="status"` line, "Loading
  sessions&hellip;".
- Skeleton bars sit under it: 12px tall, `--color-hairline`, 70% and 40%
  wide, between hairline rules, `aria-hidden`.
- The bars do not shimmer or pulse.

**Empty**

- What is missing, in bold ("No commits yet.").
- Why, as a hint ("Commits appear once CXTHub has read this repository on
  GitHub.").
- What to do: numbered steps with command blocks (section 22), or one
  primary button.

**Error**

- A note with `--status-bad-*` and a 3px left edge, `role="alert"`.
- The title names the thing that failed ("Segments"), then what happened and
  what to do ("Try again in a moment.").
- A Retry button (primary).
- Technical detail goes in a disclosure ("Details"), in mono.

**No access**

- A neutral note: "No access", then "You don&rsquo;t have permission to see
  or change this." (en.ts).
- Navigation the person cannot use is removed, not disabled.

**Tokens.** `--color-hairline`, `--color-ink`, `--color-ink-soft`,
`--status-bad-text`, `--status-bad-bg`, `--status-bad-edge`,
`--border-width-edge`, `--font-size-24`, `--line-height-24`,
`--font-size-14`, `--line-height-14-read`, `--layout-measure`.

**Keyboard and screen reader.** Status and alert roles as above. Focus is
not moved by a state change, except that a Retry button keeps focus while it
runs.

**Breakpoints.** Padding 32px at full width; 24px by 16px at 960px and below.

---

## 29. Commit graph

The drawing rules, specimen sheets in both themes, and the segment
switcher's states are on the rules page:
`explorations/2026-12-juice/swiss/graph.html`.

**What this spec fixes.**

- **Lanes**: `--lane-main` and `--lane-1` to `--lane-7`, given in order,
  with `-on-ink` versions for an ink fill. Each holds 3:1 on paper and on the
  mark tint in both themes. Lanes are lines and swatches, never text.
- **Lines**: `--graph-line-width`. Dotted (`--graph-link-dasharray`) for a
  link that is not a Git parent.
- **Nodes**: `--graph-node-{commit, merge, squash, head, pending}-shape` and
  `-size`.
  - A commit is a circle; a merge a diamond; a squash a square; the head of
    an open branch a triangle.
  - A pending commit is a circle with a `--graph-pending-dasharray` outline.
  - Nodes are filled `--graph-ground` with a lane-colored outline. Selected:
    filled with the lane, and larger by `--graph-node-selected-grow`.
  - Highlighted: filled `--color-mark` with a `--graph-highlight-ring-width`
    ink ring at `--graph-ring-offset`.
  - Focused: a `--graph-ring-width` `--color-focus` ring at the same offset.
- **Geometry**: `--graph-lane-width`, `--graph-node-offset-y`,
  `--graph-row-height`, `--graph-row-height-two-line`,
  `--graph-column-min-width`.
- **Labels**: `--graph-label-*` (section 14).

**Rules that matter most.**

- Never color alone: every relation the graph draws is also written in the
  row.
- The rail is `aria-hidden`.
- At 960px and below the graph keeps its column width and the list takes
  the screen.

What cxthub decides is in section 31.

---

## 30. What cxthub renders that this spec does not cover yet

Read from cxthub's `frontend/web/src/components` (69 components) at
`21aa3f4`. These are left for a later version; nothing here designs them.
Until then cxthub draws them from the foundations (section 1) and the nearest
component named in brackets.

1. **Activity heatmap** (`ActivityHeatmap`, `TokenActivity`): a grid of day
   cells with month labels, a legend, a range choice and a hover tip. Needs
   its own sequential color scale, which is not in the tokens.
2. **Avatar and avatar upload** (`Avatar`, `Settings`, profiles): an image,
   a file input, cropping. [author mark, text input]
3. **Repository switcher in the breadcrumb** (`Breadcrumb`): a combobox and
   listbox with a search field, owners, lock icons and a check on the
   current repository. [menu button, text input]
4. **Sign-in and sign-up card** (`Login`): tabs between the two modes, the
   Google button, the reason line, a mode chip. [segmented control, buttons]
5. **Device approval** (`DeviceApprove`): entering and confirming a device
   code, the approved state. [text input, notices]
6. **MCP sign-in consent** (`MCPConsent`): the client, the scopes asked
   for, warnings, Allow and Deny. [sheet, notices]
7. **Analytics consent banner** (`ConsentBanner`): a banner fixed to the
   page with Accept and Decline. [notice, buttons]
8. **Switch** (`Settings`, `role="switch"`), **checkbox** and **radio list**
   as visible form controls (enterprise and organization settings). The
   reference screens only draw them as segmented controls or hidden inputs.
9. **File input** (`About`, profiles, settings).
10. **Password field** with show and hide (`Login`, `EnterpriseAuditSink`,
    `EnterpriseOwnerRecovery`).
11. **Save bar** for settings forms (`account-savebar`).
12. **Data tables** beyond pricing: SCIM tokens, role capabilities
    (`RoleCapabilities`, `EnterpriseSCIM`), storage ledger (`StorageUsage`).
    Sorting, row actions and empty rows are not specified. [comparison table]
13. **Markdown rendering** (`Markdown`): headings, lists, tables, code
    blocks and quotes inside summaries and notes.
14. **Conversation parts** not yet drawn (`EventStream`, `AgentExchangeRow`):
    diff lines, attachments, the compaction divider and compact summary, an
    interrupted turn, a failed tool step, a missing agent report.
15. **Collectors waiting** (`CollectorWaiting`): commits waiting for a
    computer's upload, renaming a collector, cloud collectors.
16. **Upload tokens** (`UploadTokens`): making a token, showing it once,
    revoking it. [command block, masked value]
17. **Notification history** (`NotificationHistory`): a list of past
    notifications.
18. **GitHub connections and repository picker** (`GitHubConnections`,
    `GitHubRepositoryPicker`, `GitHubAccount`).
19. **Organization, team and enterprise screens** (`OrganizationTeams`,
    `EnterpriseStructure`, `EnterpriseIdentity`, `EnterpriseSAML`,
    `EnterpriseDomains`, `EnterpriseIPAllowlist`, `EnterpriseRetention`,
    `EnterpriseAccessPolicy`, `NamespaceAdministration`, `DeleteSpace`):
    mostly forms; their layouts are not specified.
20. **Invitations and setting-change requests** (`CollaborationInvitations`,
    `SettingChangeRequest`).
21. **Language switcher** (`LocaleSwitcher`). [select menu]
22. **Not found page** (`NotFound`) and the app error boundary
    (`AppErrorBoundary`). [page states]
23. **Public repository browse and dashboard** (`PublicBrowse`,
    `Dashboard`): repository lists and cards.
24. **Long documents** (`Legal`, `About`): headings, numbered clauses,
    tables of contents.
25. **Toast**: cxthub announces through live regions and has no toast
    today; `--z-toast` is reserved, the component is not specified.

---

## 31. Left to cxthub on purpose

The design system does not decide these:

- **Graph layout**: which commits share a lane, when a squash or rebase joins
  one, what links commits, what the server sends.
- **Selection and addresses**: which segment is selected first, what the
  address keeps, what is highlighted.
- **Where preferences are remembered** (theme, menu open or closed, divider
  position).
- **Font loading**: Arimo and Roboto Mono are named first in the stacks;
  self-hosting them, subsetting, and `font-display` are cxthub's. Text that
  falls outside their character sets (Hangul in session titles, for
  example) uses the system font through the stack's fallbacks; no Hangul
  face is chosen here.
- **Browser support**: every color is `light-dark()`. Supporting browsers
  without it (before Chrome 123, Safari 17.5, Firefox 120) is cxthub's call.
- **The logo files**: a light-theme asset without its white square, and a
  dark-theme asset that is not a white box (section 1).
- **Translations**: every word in a component comes from `en.ts` and its
  translations; this spec quotes the English.
- **Migration**: cxthub's current custom properties (`--ink`, `--muted`,
  `--line`, `--bg` and others) do not collide with the v1 names, so both can
  live side by side while screens move over.
