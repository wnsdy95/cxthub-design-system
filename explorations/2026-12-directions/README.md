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
| Type | Besley and Public Sans | Martian Mono, one family | Gabarito and Literata |
| Color | Petrol, stone, six mineral layers | Green-bar paper, ink, red ribbon | Ultramarine and marigold |
| Shape | Flat blocks, heavy cut lines | Bars, dotted leaders, perforations | Round shapes, one square corner |
| Density | Medium | High | Low |
| Primary action | A slab on three colored layers | Reverse video and a block cursor | A yellow speech shape |
| App layout | Commit column and one reading pane | Three panes and a status line | Thread, conversation, commit panel |
| Plans shown as | Stacks on shared bedrock | A printed comparison and a worked bill | Answers to "what do you need?" |

## Core

**Concept.** A session is one long column, and each commit is where it is cut,
like a core drilled out of rock. CXTHub already works this way: it cuts every
session at the commits it made. So a commit shows as a layer, its depth is how
much conversation it took, and its color and pattern are the session it came
from. Work that is not pushed is loose ground on top. A reader sees where the
thinking happened before reading a word.

**Strengths**

- The commit list carries information no other tool shows: which commits were
  argued over, and which belong to one session.
- The motif works at every size: the logo, the button, a public repository's
  summary, the storage meter, the pricing stacks.
- Two panes in place of three. Worktrees, branches and pull requests move into
  one strip, which answers "not easy to use" most directly.
- Every layer has a pattern as well as a color, so color is never the only cue.

**Risks**

- It needs a real measure of depth (turns, or records) for every commit, and a
  rule for very long ones. The mock-up caps nothing.
- Six colors are few. A repository with many sessions reuses them, so a color
  only tells neighbours apart.
- Colors and patterns must stay on layers. Spread over the rest of the
  interface they would become noise.

## Greenbar

**Concept.** Before screens, everything a person and a computer said to each
other came out on one continuous sheet of green-barred paper. CXTHub is
`git log` with the conversation printed underneath each commit, so it is set as
exactly that. Bars separate the speakers, a perforation is a commit, and the
whole page sits on one 24 px line. The main action is reverse video, the way a
terminal has always said "this one".

**Strengths**

- The strongest character of the three, and the one developers recognize at
  once. The landing page explains the product by printing the same commit twice.
- The densest app: fourteen commits, the navigation and the conversation in one
  view, with room for keyboard use.
- The clearest pricing: a true comparison table, and a worked bill that shows
  what the first-year offer is worth.
- One font family and few colors make it the cheapest to build and keep.

**Risks**

- Long conversations in a monospaced face are slower to read, and reading long
  conversations is the product.
- It can read as nostalgia, and may feel less at home to an Enterprise buyer.
- Three panes keep most of today's structure, so it gains less in ease of use.

## Duet

**Concept.** A commit is what a person and an agent agreed on. Duet gives each
voice its own typeface and color: yellow is you, blue is the agent. The rule
covers the interface too, so every main action is yellow because it is something
you do. Both voices hang on one thread, and the knots in it are the commits. A
bigger knot took more conversation.

**Strengths**

- The landing page is understood fastest: a question, an answer, and the commit
  they became. Nothing competes with the yellow button.
- Who said what is never in doubt, and the agent's long answers get a face made
  for reading.
- Billing speaks in sentences: what you pay, for whom, and when.
- The friendliest of the three, and the closest to CXTHub's puppy logo.

**Risks**

- It can be mistaken for a chat application, which undersells the link to Git.
- Low density: a long session is a long scroll.
- A yellow button on a white page has strong text contrast but a faint outline.
  The label identifies it, so it passes WCAG 2.2 AA, but it stands out much less
  there than on blue.

## What was checked

Every page was rendered at 1440 px and 375 px, in light and in dark, and looked
at. On each render:

- the contrast of every visible piece of text was measured against what is
  painted behind it: the lowest ratio in any direction is 5.51:1;
- axe-core found no WCAG 2.2 A or AA violation;
- nothing scrolls sideways.

The same was done with search open, the commit list open, tool calls expanded,
monthly prices shown and the cancel confirmation open. Every focusable element
was reached with the Tab key and shows a focus ring. The color tokens are
checked by a script that stays in this repository:

```
node scripts/contrast.mjs
```

Only Chromium was used. The pages rely on `light-dark()` and `:has()`, which
need Safari 17.5, Firefox 121 or Chrome 123 and later. No screen reader was used.

## What is invented or open

- **The public repositories are invented**, and so are their numbers. The
  landing page's proof needs real public repositories before it ships.
- **The marks next to the name are placeholders.** CXTHub's puppy logo is not
  copied here, because its license does not cover brand assets.
- **The pages have no JavaScript.** The theme toggle works, but the choice does
  not follow you to the next page; links that end in `#light` or `#dark` open a
  page in that theme. Copy buttons and the seat stepper do nothing. Focusing the
  search field shows sample results.
- **Some copy is new**, where cxthub's `en.ts` has none or is too long for the
  place: "Read a live public repository", the worked bill, the plan questions in
  Duet, the billing sentences.
- **Greenbar's keyboard shortcuts are a proposal.** cxthub has none today.
- **Changing plan in place is a proposal.** Whether PayPal subscriptions can
  switch from monthly to annual, or from Pro to Enterprise, was not checked.
- **The launch offer ends on December 31, 2026** by the default in cxthub's
  `docs/PRICING.md`. The promotion copy needs another date, or removal, after it.
