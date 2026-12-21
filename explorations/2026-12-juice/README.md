# Three directions made with Juice (December 2026)

Three more directions for CXTHub, one per style the owner chose. Juice designed
each landing page and each app page; the pricing and billing pages are built
from each direction's own system, written down below. The three hand-made
directions (Core, Greenbar, Duet) in `../2026-12-directions/` are unchanged, and
their words, sample data and states are the content of these pages too.

| Folder | Style | Pages |
|---|---|---|
| `swiss/` | Swiss typographic minimalism (type and grid only) | [landing](swiss/landing.html), [pricing](swiss/pricing.html), [billing](swiss/billing.html), [app](swiss/app.html) |
| `editorial/` | Editorial design (magazine, newspaper) | [landing](editorial/landing.html), [pricing](editorial/pricing.html), [billing](editorial/billing.html), [app](editorial/app.html) |
| `technical/` | Technical drawing style (grid lines, annotations, monospace type) | [landing](technical/landing.html), [pricing](technical/pricing.html), [billing](technical/billing.html), [app](technical/app.html) |

What each page is:

- `landing.html`: Juice's landing page 1:1, renamed from `index.html`. The fact
  corrections listed at the end and CXTHub's logo (see "The logo") are the only
  changes.
- `app.html`: a repository's conversation at a commit. One extra Juice call per
  direction made it (see "The app pages"), with the landing page as its
  reference. It is Juice's page 1:1, except for the changes listed under each
  direction.
- `pricing.html` (public) and `billing.html` (signed in): built by hand from the
  direction's system only, with Core's words, sample data and states. They hold
  no script; every state is CSS (`:has()`, `<details>`, `popover`).

## Side by side

Only what the pages do.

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
| App layout | Two columns: 2×2 session filters and the commit list, then the open commit and its conversation as rows with square author marks | Two columns: a sidebar on the panel ground, then the conversation as chat bubbles (alex right, Claude left) | Two columns: a ledger of commits, then the conversation as transcript rows |
| Plans shown as | A four-cell matrix ruled in black | A four-column price ledger in warm hairlines | A comparison table, plans as columns; it scrolls sideways on a phone |

All three, on every page that shows them, write the agents' names out (Claude
Code, Codex; Claude on a turn) and mark them in the product's colors: Claude Code
orange `#D97757`, Codex indigo `#5E68F0` (`frontend/web/src/toolDisplay.ts` in
cxthub). The mark sits beside the name; the name keeps the page's own ink. No
direction's brand color marks an agent.

## Swiss: `swiss/`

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
  AGENTS).
- App, set to the landing's palette: `#141414` → `#111`; `#bdbdbd`, `#ccc`,
  `#ececec` → `#e4e4e4`; the tint `#f6f6f6` → white; translucent whites on the
  black bar → `#777` and `#333`. Fonts were already the landing's.
- App, facts: the "/" key hint on search is removed (the web app has no such
  shortcut); the mask shows cxt's real text, `{this is deleted by security
  policy}`; Open on GitHub no longer leaves the mock-up; the wordmark links to
  the landing page.
- App, agents: orange and indigo marks beside Claude Code and Codex; Claude's
  square author mark is filled orange.
- App, markup: the "Read on" link's accessible name is its visible text.

### Gaps

- Light only on all four pages; dark mode is not done yet. No theme toggle.
- Text below WCAG AA, on Juice's pages only: muted `#777` on white, 4.48:1 (33
  texts on the app page, 4 on the landing); pale `#e4e4e4` on white, 1.27:1 (two
  landing labels). Pricing and billing use only pairs that pass, except the
  disabled stepper sign at its limit (5 or 8 seats), `#777` on white, 4.48:1;
  WCAG does not count disabled controls.
- 375 px: nothing runs past the edge. On the landing's phone navigation the
  wordmark shares a row with two links and Security wraps; pricing keeps that
  as it is.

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

- Landing: the fact corrections from the first round stay.
- App, set to the landing's palette: `#242424`, `#2b2623` → `#222`; `#3d3d3d` →
  `#3b3838`; `#4c423c` → `#514a3b`; `#dec7c0`, `#e6c6a0` → `#d5d0c5`; `#e6dfd3` →
  `#e2ded4`; the rust tint `#f8efec` → `#f5f2e8`. Fonts were already the
  landing's.
- App, facts: the "/" key hint is removed; `***MASKED***` became `{this is
  deleted by security policy}`; Open on GitHub stays in the mock-up; the brand
  links to the landing page.
- App, agents: a round orange or indigo dot beside each Claude Code, Codex and
  Claude. The sub-agent row's edge was rust and is now Claude Code's orange; its
  badge lost the rust, so rust marks no agent.
- App, markup: the signed-in chip carries its name as text, not as an
  `aria-label` on a `div`.

### Gaps

- Light only on all four pages; dark mode is not done yet. No theme toggle.
- Text below WCAG AA, on Juice's pages only: `#888` on paper or panel, 3.23 to
  3.49:1 (21 texts on the app page: counts, times, "only you", the agent names
  in the commit list; 9 on the landing); `#aaa` on the panel, 2.15 to 2.29:1
  (the app's slash and dots); terminal comments `#595959` on `#211f1f`, 2.34:1;
  code strings `#687a3d` on the panel, 4.37:1. Pricing and billing use only
  pairs that pass.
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

- Landing: the fact corrections from the first round stay.
- App: fonts and colors were already the landing's; no palette change.
- App, facts: the "/" key hint is removed; the brand links to the landing page.
  The mask chip shows no invented value, so it stays.
- App, agents: an orange or indigo ring beside each Claude Code, Codex and
  Claude. The sub-agent card was violet, too close to Codex's indigo; it is now
  in Claude Code's orange, link included.

### Gaps

- Dark only on all four pages; light mode is not done yet. No theme toggle.
- Text below WCAG AA, on Juice's pages: meta `#6e7582` on the page, 3.94 to
  4.11:1 (31 texts on the app page, about 30 on the landing); dim `#565d69`,
  2.87:1 (times, slashes, "No session"); cyan `#5eb4d0` on the wash, 4.04:1 (the
  chosen toggle, the live row's tag); green `+118` 3.74:1 and red `−4` 2.49:1 on
  the commit bar; the header's slash `#2d3340`, 1.50:1; step numbers `#8b919c`
  on the live row, 3.00:1.
- On pricing and billing the system's passing pairs are used instead: small
  grey text is `#8b919c` (6.01:1), not `#6e7582`, and the chosen toggle is
  `#7cc0d8`, the system's highlight cyan, on the wash (4.71:1), not `#5eb4d0`.
- 375 px: the landing's setup panels run 18px past the edge, as in the first
  round. On the app page the header's "Public" badge is cut off. The pricing
  table scrolls sideways inside its frame, as on the landing.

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

## The app pages

None of the three landing pages has a conversation, turns, a diff or a pane
layout, so each direction got one extra Juice call for `app.html`, with
`reference_ids` set to its landing generation. Model `juice-1`, no images, no
`count`. Fonts came back the same as each landing's; Swiss and Editorial came
back with a few colors of their own, set to the nearest landing color as listed
above, and nothing else about the look changed.

| Direction | App generation | Reference (landing) |
|---|---|---|
| Swiss | `gen_EkseCYp9gs6gwgJG-W_5X5s-` | `gen_md3xdKvWITn_-gepCRSS_Lgj` |
| Editorial | `gen_14SUwZo1kub3eI1RPmVEflo9` | `gen_8wdL2nTDJAxSmrrnSrZxprLn` |
| Technical | `gen_tylEZR3wnvIL1B0f9qY-dsYM` | `gen_MttcJZHjtnCz51H_Ym6DFMJ-` |

Each page shows what the brief asked for: the commit cutting across the
conversation, "Not pushed", "No session yet", "part 2 of 3 of the session",
and on a phone the commit list and summary folded away so the conversation
starts on the first screen. The sub-agent lines inside "Show the work" are
Juice's sample content.

The brief, the same for all three, taken from Core's `app.html` with no style
words:

```text
The app screen of CXTHub (cxthub.io): a repository's conversation at a commit.

The repository is acme-labs / checkout-service, public. alex is signed in. At the top: a search field, "Search commits, branches, conversations".

Sessions: All sessions 9. Not pushed: 1, only you. No session yet: 1. Archived: 2. Branch: main (also webhook-signatures and event-key). Pull request: Any (or #7 Accept signed webhooks).

Commits on main, newest first. Each commit shows its subject, its short hash, who committed it, the day, and how many turns of conversation it took with which agent, Claude Code or Codex:
- Not committed yet. Not pushed, only you see this.
- Update the README with the retry flow. 2c90e7d51a. mina, Dec 18, 6 turns with Claude Code.
- Key retries by event id, not by delivery. 4e19c07ab2. alex, Dec 17, 14 turns with Claude Code.
- Skip duplicate events in the retry queue. b7d20f6e91. alex, Dec 17, 22 turns with Claude Code. Part 2 of 3 of one session. This is the open commit.
- Log each retry with its event id. 93ab5c1f7e. alex, Dec 17, 5 turns with Claude Code.
- Merge pull request #7. e08d4a62c3. Its sessions are on the commits below.
- Add tests for signature parsing. c51f8b20d7. mina, Dec 16, 9 turns with Codex.
- Fix signature header parsing. 81fa3c5d04. mina, Dec 16, 17 turns with Codex.
- Refresh the setup guide. 5d6e29f0b8. jonas, Dec 15. No session, pushed without cxt.
- Start the checkout service. 0a7be1c934. priya, Dec 14, 11 turns with Claude Code.

The open commit: Skip duplicate events in the retry queue, b7d20f6e91, by alex on December 17, 2026 at 14:41. Claude Code, part 2 of 3 of the session. Actions: Fork from this commit, Set as compare base, Open on GitHub.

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
Read on: part 3, Key retries by event id, not by delivery.

On a phone the conversation starts on the first screen; the commit list, the summary and the actions fold away above it.
```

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
- Juice's landing and app pages use inline JavaScript (reveals, accordions, the
  price switch, copy buttons, folds); they keep it because they are kept 1:1.
  Pricing and billing have no script.
- External assets: Google Fonts only. No photographs anywhere.
- "Open source": the brief says "The source code is open." Some Juice pages say
  "open source". Only the MIT and "every repository" claims were corrected; see
  `LICENSING.md` in cxthub for what is open source and what is source-available.
- How it was measured: every page at 1440 and 375px, looked at from top to
  bottom next to its landing page; every visible text measured against what is
  drawn behind it with the WCAG 2.2 formula, plus axe; each sheet and state
  opened (cancel, change plan, comparison, checkout monthly and yearly, PayPal
  refused, 5, 6, 7 and 8 seats). `scripts/contrast.mjs` reads token pairs from a
  `contrast.json` next to a stylesheet; these pages have none, because the
  Juice pages' pairs below AA would fail the repository check.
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
