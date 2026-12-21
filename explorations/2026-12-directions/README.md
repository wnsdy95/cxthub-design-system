# Three visual directions, December 2026

Three directions for the CXTHub redesign. The owner picks one, or a mix; only
then are tokens and components written. Open [`index.html`](index.html) to see
them side by side.

Each direction has the same four pages, so that three screens are covered:

| Screen | Page |
|---|---|
| Landing | `landing.html` |
| Pricing and billing | `pricing.html` (public) and `billing.html` (signed in) |
| App | `app.html`, a repository's conversation at a commit |

All three use the same copy and the same sample repository. What differs is the
design, not the words.

| | Core | Greenbar | Duet |
|---|---|---|---|
| Motif | A drilled core, cut at commits | `git log` on continuous paper | Two voices on one thread |
| Brand color | Petrol | Printer green | Bottle green with lime |
| Claude Code, Codex | Warm layers, indigo layers | Orange ink, indigo ink | Peach speech, lavender speech |
| Type | Besley and Public Sans | Martian Mono, one family | Gabarito and Literata |
| Korean type | Hahmlet and Noto Sans KR | Nanum Gothic Coding | Gothic A1 and Noto Serif KR |
| Shape | Flat blocks, heavy cut lines | Bars, dotted leaders, perforations | Round shapes, one square corner |
| Density | Medium | High | Low |
| Primary action | A petrol slab on the agents' layers | A green block and a cursor | Lime on green, shaped like speech |
| A commit in the conversation | A layer with a heavy cut line | A line between two perforations | A knot the thread runs through |
| A masked secret | Hatched rock | Overstruck type | A covered word |
| App layout | Commit column and one reading pane | Three panes and a status line | Thread, conversation, commit panel |
| Plans shown as | Stacks on shared bedrock | A printed comparison and a worked bill | Answers to "what do you need?" |

## What all three answer

An audit of today's product came in after the first version of these mock-ups.
They were reworked to answer it, all three in the same way, so that the choice
stays about the design.

- **A brand color.** CXTHub already shows Claude Code in orange and Codex in
  indigo. The brand color in every direction is a third hue that cannot be
  mistaken for either, and an agent's color is never used for an action.
- **The cut is the story.** The landing page opens with three lines of a
  conversation and the commit they became, built from the same parts as
  the app. In the app, the commit cuts across the conversation where it happened.
- **One main action per decision.** Secondary actions are outlined, plain or
  text, so black bars no longer stack up.
- **Billing says what you pay.** The next payment comes first. Each space shows
  its sum (6 seats × $8 = $48/mo). Changing seats shows the new price before it
  is confirmed. Cancelling opens a sheet that says what happens until the end
  date, after it, and always. Upgrading compares the plans in place, then shows
  what is due today and later. When PayPal refuses, the page says whose problem
  it is and what has not changed.
- **The conversation starts on a phone's first screen.** The commit list, the
  summary and the actions fold away above it.
- **Plain words.** "On Hold" is "Not pushed", "Waiting" is "No session yet", and
  a segment is "part 2 of 3 of the session".

## Core

**Concept.** A session is one long column, and each commit is where it is cut,
like a core drilled out of rock. CXTHub already works this way: it cuts every
session at the commits it made. So a commit shows as a layer. Its depth is how
much conversation it took, its color is the agent, and its pattern is the
session. Work that is not pushed is loose ground on top. A reader sees where the
thinking happened, and with which agent, before reading a word.

**Strengths**

- The commit list carries information no other tool shows: which commits were
  argued over, with which agent, and which belong to one session.
- The motif works at every size: the button, a public repository's summary,
  the seats, the storage meter, the pricing stacks.
- Two panes in place of three. Worktrees, branches and pull requests move into
  one strip, which answers "not easy to use" most directly.
- Agent names are always written out and every layer has a pattern, so color is
  never the only cue.
- The Korean pairing is the closest match in weight and character of the three.

**Risks**

- It needs a real measure of depth (turns, or records) for every commit, and a
  rule for very long ones. The mock-up caps nothing.
- Five patterns are few. A repository with many sessions reuses them, so a
  pattern only tells neighbours apart. A third agent needs a third color family.
- Patterns must stay on layers. Spread over the rest of the interface they would
  become noise.

## Greenbar

**Concept.** Before screens, everything a person and a computer said to each
other came out on one continuous sheet of green-barred paper. CXTHub is
`git log` with the conversation printed underneath each commit, so it is set as
exactly that. Bars separate the speakers, a perforation is a commit, and the
whole page sits on one 24 px line. The green of the paper is the brand color: a
solid block of it, with a cursor waiting after it, is the main action.

**Strengths**

- The strongest character of the three, and the one developers recognize at
  once.
- The densest app: fourteen commits, the navigation and the conversation in one
  view, with room for keyboard use.
- The clearest pricing: a true comparison table, a worked bill, and a payment
  summary printed as a statement.
- One font family and few colors make it the cheapest to build and keep.

**Risks**

- Long conversations in a monospaced face are slower to read, and reading long
  conversations is the product.
- **Korean is its weakest point.** Nanum Gothic Coding stops at weight 700 next
  to headlines at 800, its spaces are wide, and the same text runs noticeably
  longer than in the other two. Korean characters do not fall on Martian Mono's
  grid.
- It can read as nostalgia, and may feel less at home to an Enterprise buyer.
- Three panes keep most of today's structure, so it gains less in ease of use.

## Duet

**Concept.** A commit is what a person and an agent agreed on. Duet gives each
voice its own typeface and color: lime is you, peach is Claude Code, lavender is
Codex. The rule covers the interface too, so every main action wears lime and
green because it is something you do. The voices hang on one thread, and the
knots in it are the commits, colored by agent. A bigger knot took more
conversation.

**Strengths**

- The landing page is understood fastest: a question, an answer, and the commit
  they became. Nothing competes with the lime button.
- Who said what is never in doubt, and the agent's long answers get a face made
  for reading.
- Billing speaks in sentences: what you pay, when, and for whom.
- The friendliest of the three, and the closest to CXTHub's puppy logo.

**Risks**

- It can be mistaken for a chat application, which undersells the link to Git.
- Low density: a long session is a long scroll.
- It uses the most colors at once. With lime, peach, lavender and green on one
  screen, anything new has to borrow one of them.
- Four type families for two scripts is the heaviest font load of the three.

## The logo

The mark beside the name is CXTHub's puppy logo, from the owner's light-theme
and dark-theme files (December 2026), in place of the placeholder marks. Each
header carries both, painted with `light-dark()`, so the page's theme picks one:
Auto, Light, Dark, or a link ending in `#light` or `#dark`. The dark circle sits
on light ground, the light circle on dark ground. The puppy is cut out of the
circle, so it takes the color behind it.

- Size: 28px in Core and Greenbar, 30px in Duet (24px in Duet's app on a phone).
- Duet's green field is dark in both themes, so its landing and pricing headers
  always show the light circle (`.field .brand svg { color-scheme: dark; }`).
- Greenbar's landing, pricing and billing pages show the name alone on a phone,
  as they did with the old mark: with the logo, the Menu button wraps at 375px
  and the header runs 8px past the edge at 320px. The app page keeps it.
- How the two files were prepared: "The logo" in `../2026-12-juice/README.md`.

## What was checked

Every page was rendered at 1440 px and 375 px, in light and in dark, and looked
at. On each render:

- the contrast of every visible piece of text was measured against what is
  painted behind it: the lowest ratio in any direction is 5.51:1;
- axe-core found no WCAG 2.2 A or AA violation;
- nothing scrolls sideways.

The same was measured with each of these open: search, the commit list, the
summary, the agent's work, monthly prices, the phone menu, the Windows install
command, the plan comparison, the checkout, change and cancel sheets, the
refused payment, and every seat count. The logo was looked at in every header
at both widths, in Auto with a light and a dark system setting, Light and Dark.
One result was set aside: with Core's
search results open, axe-core reports a button that the results partly cover as
too small. Every focusable element was reached with the Tab key and shows a
focus ring. The color tokens are checked by a script that stays in this
repository (214 measurements):

```
node scripts/contrast.mjs
```

The Korean typefaces were tried outside this repository with the product's own
Korean copy, at headline, body and button sizes.

Only Chromium was used. The pages rely on `light-dark()`, `:has()` and popovers,
which need Safari 17.5, Firefox 125 or Chrome 123 and later. No screen reader was
used.

## What is invented or open

- **The public repositories are invented**, and so are their numbers. The
  landing page's proof needs real public repositories before it ships.
- **The pages have no JavaScript.** The theme toggle works, but the choice does
  not follow you to the next page; links that end in `#light` or `#dark` open a
  page in that theme. Copy and confirm buttons do nothing, and the seat stepper
  goes from 5 to 8. It starts at 7, one more than acme-labs has, so that the
  price preview is in view. The sheets do not hold keyboard focus as a finished
  dialog must.
- **"Show this page: after PayPal refuses"** in the billing footer belongs to the
  mock-up, not to the design.
- **Some copy is new**, where cxthub's `en.ts` has none or is too long for the
  place: "Read a live public repository", the three setup steps, the worked bill,
  the plan questions in Duet, the billing sentences and sheets.
- **Not drawn:** a full product tour, the activity heat map, and billing states
  other than active, free and refused (seats short, paused, ending).
- **Greenbar's keyboard shortcuts are a proposal.** cxthub has none today.
- **Changing plan in place is a proposal.** Whether PayPal subscriptions can
  switch from monthly to annual, or from Pro to Enterprise, was not checked.
- **The launch offer ends on December 31, 2026** by the default in cxthub's
  `docs/PRICING.md`. The promotion copy needs another date, or removal, after it.
