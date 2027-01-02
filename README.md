# CXTHub design system

The visual language of [CXTHub](https://cxthub.io): design tokens, a component
specification and reference mock-ups for the landing page, pricing and billing,
and the web app.

CXTHub keeps Claude Code and Codex sessions with the Git commits they produced.
This repository decides how that product looks and feels.

## Status

**v2: every screen covered, tokens in three layers.** cxthub copies
`tokens/tokens.css` and `components/SPEC.md` at a pinned commit.
[`components/COVERAGE.md`](components/COVERAGE.md) maps every cxthub screen to the
page that shows it.

**v2.23** writes down what the app decided since v2.22: the guide, the plan cards, the side menu, an open
commit, and the free trial.

- **Guide** (sections 1, 41, 53 and the new section 63). It has many pages, with the list of all
  pages and the outline of the open one at the left. The screens of the app are drawn as text in HTML, so the
  rules about pictures, their script and `alt` are gone. The outline is a component of its own. A
  list that is longer than its room fades at its edge and says how many items are out of sight.
- **Plan cards** (sections 9 and 25). The button opens a menu of the places to buy the plan for, and
  says which of them have it. The annual price is what a month costs, beside the monthly plan's price.
- **Billing** (section 26). The badge of a paid plan says "Subscribed", a plan from the enterprise above
  says where it is changed, and the settings have a section Plan that leads to Billing.
- **Side menu** (section 4). Its four groups fold. The bar of the chosen item is now an edge in
  `--color-ink`, so it can be seen in dark mode and in high contrast.
- **An open commit** (sections 17, 18, 19 and 55). The session's name where the author would only be a
  tool, one line for the tools used, notes between the head and the first segment, and a fold for
  many computers.
- **Free trial** (sections 25, 26, 27, 37 and 56). Its button on the plan card, its states on Billing, its
  form in a sheet, checkboxes as one question, and the consent to advertising.
- **Small** (sections 2 and 29). "More guides" on the landing page; the hover and the high contrast of
  a fold in the graph. The e-mail `deletion-final` has the server's sentence about backups.
- **Tokens.** None is new, changed or removed.

**v2.22** draws a squash and a rebase in the commit graph so that the whole branch shows. The three
options are in [`explorations/2026-12-graph/index.html`](explorations/2026-12-graph/index.html);
option A was chosen, with one fold for each branch.

- **Squash** (section 29). One line for each branch, with an arrowhead at a large dot. The dot holds
  the number of commits and always has the color of the main lane.
- **Rebase** (section 29). The commits from before a rebase or a force-push leave the list and stand
  in one fold for each branch, under the oldest commit of the new version. When the fold is open, a
  thin gray line joins them and goes on down to the commit the old branch started from.
- **Pull requests, cherry-picks** (sections 14 and 29). The end of an open pull request is a ring,
  the end of one closed without a merge is a cross, and a line of round dots leads to the source of
  a cherry-pick.
- **Commit card** (section 17). "Part of #42" with a regular title, the count in the head of the list,
  and a selected commit that has a ring and no longer grows. Its fold does not turn dark with it.
- **Pages.** `graph.html` has a new part, "What a rebase leaves behind", with ten states. `app.html` has a
  fold that works, and `landing.html` has the new squash.
- **Tokens, new.** `--graph-pick-dasharray`; `--graph-old-color`, `--graph-old-on-mark`,
  `--graph-old-on-ink`, `--graph-old-line-width`; `--graph-arrow-length`, `--graph-arrow-width`,
  `--graph-arrow-gap`; `--graph-count-font-size`; `--graph-node-old-shape`, `--graph-node-old-size`,
  `--graph-node-open-shape`, `--graph-node-open-size`, `--graph-node-closed-shape`,
  `--graph-node-closed-size`; `--graph-fold-height`, `--graph-fold-node-offset-y`,
  `--graph-fold-start-height`.
- **Tokens, changed.** `--graph-node-squash-shape` is a plain circle and `--graph-node-squash-size` goes
  from 13 to 18 px. `--graph-row-height` is 52 px (50), `--graph-row-height-two-line` 76 px (72) and
  `--graph-relation-line-height` 16 px (18), as measured. `--graph-link-dasharray` is only for the line up to
  the new version, `--graph-label-link-border-style` only for cherry-picks, and `--graph-ring-width` with
  `--graph-ring-offset` also for the selected commit.
- **Breaking:** `--graph-squash-mark-shape`, `--graph-squash-mark-size`, `--graph-squash-mark-offset` and
  `--graph-node-selected-grow` are gone. Nothing takes their place.

**v2.21** gives the deletion e-mails the hour, and adds four small rules from the app. No page changed.

- **E-mails** (section 58). `{{paid_until}}` in `deletion-deleted-paid` and
  `deletion-deleted-paid-inner` is date and time, in UTC. `deletion-last-notice` has a new value,
  `{{until}}`, with date and time; the large date stays the day alone. `deletion-deleted-inner` says
  "before that plan's paid time ends".
- **Questions** (sections 27 and 47 to 49). What the line under the title says before an identity
  connection is disabled and before an expired invite link is revoked, and what Disconnect says.
- **Billing** (section 26). Too few seats or bundles, once the payment day has passed.
- **Tokens.** None added, renamed or removed.

**v2.20** adds the plans that a deletion stopped, and two rules about limits and questions.

- **Billing** (section 26). The account that pays for something that was deleted sees its plan in a
  list of its own and can cancel it: three states, and the sheet that asks first.
- **Dates and limits** (section 1). A limit within a day shows the hour.
- **Questions** (section 27). A question names what it is about, in its title or right under it.
- **GitHub connections** (section 47). The question before a link is removed names both sides.
- **Buttons.** On the landing, pricing and billing page a button no longer turns over when it has the
  focus. It has the ring only, as section 6 says, so the safe answer of a sheet stays filled.
- **E-mails.** No change: a test in PayPal's sandbox confirmed "nothing is charged while it is
  deleted".
- **Tokens.** None added, renamed or removed.

**v2.19** adds four rules that came from building v2.18 into the app.

- **Safe answers** (section 27). A safe answer never has the word of another button in the same row
  that does something. Before somebody who stayed behind is removed, it says "Decide later".
- **GitHub teams** (section 47). Removing the link of a team asks first, and the question says what
  becomes of the people in it.
- **Who stayed behind** (section 48). The list and its two buttons are described and drawn. The table
  of tabs names the forms of an enterprise under the tab where the app has them.
- **Guide** (section 53). In a list of commits the numbers may follow time. The chosen line of a menu
  in a terminal is printed, so it is not bold.
- **Top bar** (section 3). On a profile the owner is the name and stays on a small screen.
- **Tokens.** None added, renamed or removed.

**v2.18** puts the search of a repository on every tab and finishes the safe answers.

- **Top bar** (section 3). The search field stands in the bar on every tab of a repository, its
  settings too. It is there from the first moment, so that no row comes later on a small screen.
  Where the owner is hidden to save room, it shows while it has the focus.
- **Safe answers** (section 27). The sheets that delete a repository or a space say "Keep it".
- **Sheets** (section 27). The page behind keeps the room of its scroll bar only where the bar
  took room.
- **Guide** (section 53). A number in a picture covers no letter, no other words and no other
  control, and where it goes when its usual place is taken.
- **Tokens.** None added, renamed or removed.

**v2.17** describes the guide with its pictures and gives every question its safe answer.

- **Guide** (section 53, new page `guide.html`). A picture of the app, the numbers that tie it to
  its words, and what a terminal shows. The landing page still has no screenshots.
- **Safe answers** (section 27). A table with the words for every question that takes something
  away. What gives or adds something keeps "Cancel", and so does archiving a session, whose
  first button is the filled one, as in the app.
- **Leaving an organization** (section 48). The question, and a note when a link to it has nothing
  to ask any more.
- **Deleted** (section 48). One paid plan of something inside is named in the row.
- **Loading** (section 28). A skeleton inside another has no wait of its own.
- **Markdown** (section 42). A small label in running text keeps its own size and line.
- **E-mails** (`emails/`). New: `access-lost-github-unreadable`, for a GitHub team that could not be
  read for seven days.
- **Tokens.** None added, renamed or removed.

**v2.16** has the words for paid plans that are paused, and five more e-mail templates.

- **Deleting and restoring** (section 48). A deletion pauses a paid plan and no longer cancels
  it. The delete sheets say so, a row on Deleted says until when the plan comes back, and the
  restore sheet has a line for each plan and a hint under the person who pays. Whoever could
  delete something can also delete it for good.
- **Account menu** (section 9). The page that is open is bold and has `aria-current="page"`.
  `account.html` and `deletions.html` have the menu in their bar now.
- **E-mails** (`emails/`). New: `github-team-joined`, `github-teams-unreadable` and
  `access-lost-github`; and `deletion-deleted-inner` and `deletion-deleted-paid-inner`, for when
  something inside what was deleted has a paid plan. A note that is only a link has its address
  below it in the plain text.
- **Focus** (section 1). Where the app moves the focus to a note or a heading because something
  was done, no frame is drawn.
- **A change of the terms** (section 21). A text that is out changes only with a new edition of
  the notice, which everybody sees once more.
- **Tokens.** None added, renamed or removed. The classes `.dd` and `.dd-menu` moved from the
  pages to `swiss.css`, and `.dd-r` is gone: a menu of the bar always ends where its button ends.

**v2.15** brings five details in line with the web app and takes over the words of four e-mails.

- **Account pages** (section 48). The list of pages stands beside the page, or not at all: at
  960px and below the account menu leads to the same pages. The closed line of v2.12 is gone.
- **Menus of the bar** (section 9). The account menu holds Deleted too. When a page is chosen
  and the bar stays, the focus goes to the menu's button.
- **A relation that names several commits** (section 29) goes on in a new line inside its box.
- **On Hold** (section 4) has no hint in the side menu; its page says it.
- **After a deletion** (section 48) the app opens Deleted, with a note over the list.
- **E-mails** (`emails/`). `deletion-deleted-paid`, `payments-continue` and `payments-stopped`
  have the words approved for a paused plan, and `payments-stopped-no-access` is new.
- **Tokens.** None added, renamed or removed. **Breaking:** the class `.nav-fold` is gone;
  `.nav-pages` is the list itself, and `.cg-rel-to` is one commit in a relation label.

**v2.14** draws the last page that had no reference and brings deleting in line with the web app.

- **Deleted** (section 48, `deletions.html`). What can still be restored and until when: every
  state of a row, and the sheets that restore it, delete it for good or release a legal hold.
- **Deleting** (sections 27, 48 and 52). What can be restored is agreed to in a sheet, without
  typing a name. `repository.html` and `organization.html` still said that it cannot be undone.
- **Planned maintenance** (section 21). To people who are signed in the notice says one thing
  more, the cloud session that may not be sent, and fits one line from 1280px on.
- **Tokens.** None added, renamed or removed. One class is new, `.rows-top`: rows with a fold
  keep their buttons at the top.

**v2.13** designs loading, in the shape of what comes, and takes one answer back.

- **Skeletons** (section 28, `loading.html`). A small set of pieces put into the content's own
  markup: a line, running text, a frame, a filled frame. Shapes for commit rows, session rows, settings rows,
  people, a conversation, a table, cards, a form section, heads, numbers and token activity.
- **Rules for loading** (section 28). When a skeleton and when one line; nothing before
  `--delay-loading`; how many rows; what happens when fewer or more come; what stays in its
  place when a part comes late; one status for the page. With a skeleton the words are for
  screen readers only.
- **The app page** (`app.html`). Three states under Show this page: everything is read, only the
  commits are there, nothing is there yet, and a button that plays them in order.
- **Commit rows** (section 17). The sessions of a commit never take a second line, and on a
  phone always have one of their own, so a row keeps its height when they come late.
- **Which page takes which** is a new table in `components/COVERAGE.md`.
- **Search hit** (section 55). Only the title is the link again; the excerpt is plain text that
  can be selected and copied.
- **Tokens.** Added: `--delay-loading` (300ms). None renamed or removed.
- **Breaking:** `.sk` no longer draws two bars from empty `<i>` elements. It is the holder of the
  pieces; use the shape of the content instead.

**v2.12** brings the documents in line with what the web app changed after v2.11, and adds one
sign and one page.

- **Notices above a page** (section 21). The band, a planned maintenance and a change of the
  terms are one component now, with one place for Close and one order.
- **Hangul and signs** (section 1). Pretendard, Noto Sans Math and Noto Sans Symbols 2 stand
  under both typefaces, so every device shows the same page.
- **Form controls** (sections 8, 20 and 44). The triangle of a fold, the slider, number fields
  and the search field are drawn by the system and not by the browser.
- **Commit graph** (section 29). The first eight lanes keep their distance, and a row's text
  begins beside the lanes that this row draws.
- **On a phone** (sections 41, 48 and 56). The head of a space is one line on every tab but the
  first, the list of account pages is one closed line, and the roles are a list.
- **Wide tables** (section 41). One sign for every table that goes on to the right: the edge
  fades and "More columns →" stands above it.
- **Links in account e-mails** (section 33). The page they open, in every state.
- **Answers.** The ring on the chosen theme, the whole search hit as one link, "CXTHub is
  back." and the rule for the next terms notice (sections 10, 55, 60 and 21).
- **Tokens.** Added: `--graph-lane-min-width` (12px) and `--graph-lanes-max-width` (200px).
  `--font-sans` and `--font-mono` name the three typefaces at their ends. None renamed or
  removed.
- **Fixed.** `pricing.html` had taken the look of the maintenance band since v2.10, because both
  used one class name.

**v2.11** adds one more e-mail (section 58): `payments-stopped`, for the person who paid,
when something was restored but its payments do not go on. That makes fifteen, in 21
templates. The other files did not change. No token was added, changed, renamed or removed.

**v2.10** adds what people see while the server is down: `maintenance.html`.

- **Countdown** (section 59): large for a page, small for a band. The digits have one width,
  and nothing beside them moves when the hours go.
- **Maintenance** (section 60): the page in place of the app, and the band above a page that
  was open. `app.html` shows the band under "Show this page".
- **Section numbers.** "Left to cxthub on purpose" is now 61 and the token index 62.
- **Tokens.** None added, changed, renamed or removed.

**v2.9** brings the documents and the pages in line with the web app, which runs the system
on every screen now. Where a picture and the app's functions differed, the function won.

- **Theme toggle** (sections 3, 9 and 10). Three icons in place of the words, which stay for
  screen readers. On a phone, signed in, it is the last row of the account menu. In high
  contrast mode the chosen one takes the system's colors.
- **Sheet** (section 27). One rule for every question before something that cannot be
  undone, in place of a rule per screen. The page behind a sheet does not scroll. Leaving a
  page with unsaved changes asks in a sheet too (section 40).
- **Notice above the page** (section 21), a silent server that is asked again (section 28),
  numbered steps with several parts (section 22), and a search hit that is one link
  (section 55).
- **Tokens.** None added, changed, renamed or removed.

**v2.8** adds two e-mails about payments (section 58): the one that says something was
deleted, for something whose paid plan can still come back, and one that tells the person
who pays that the payments of a restored plan go on. That makes fourteen, in twenty
templates. The other files did not change. No token was added, changed, renamed or removed.

**v2.7** completes CXTHub's e-mails: thirteen, in eighteen templates (section 58). The
[README of `emails/`](emails/README.md) has one table with every subject, preheader and
value, for the server's code. New in the frame: a list of one to four changes. The logo's
address is now `https://cxthub.io/email-logo.png`. No token was added, changed, renamed or
removed.

**v2.6** adds CXTHub's e-mails ([`emails/`](emails/README.md), section 58): one frame, and
the invitation, the last notice before a deletion and the stopped audit log delivery, as
HTML and plain text. "Left to cxthub on purpose" is now section
59 and the token index section 60. No token was added, changed, renamed or removed.

**v2.5** brings the line between the panes back and puts every scrollbar at the right end
of its own area. It replaces what v2.3 says below about the divider: hiding the line was a
mistake in the brief.

- **Divider** (section 23). The line is always there; only the handle comes and goes. The
  gap is gone: the list ends at the line and the context pane begins at it. What can be
  grabbed lies over both and takes no room.
- **Scrollbar** (section 57). It stands beside the edge a person sees: a line, a border or
  the window. The commit list's is beside the line, and section 23 says when the pointer
  gets the scrollbar and when the divider.
- **Legal pages** (section 53). The note at the top links to the Korean original, which
  governs, and the Korean page links back.
- **Landing page.** The headline no longer makes the page scroll sideways between 801 and
  1333px. Its words, size and line breaks are the same.
- **Tokens.** None added, changed, renamed or removed.

**v2.4** takes the choice of language off every page. CXTHub follows the browser's language:
Korean for a browser that has Korean first, English for every other. This was the owner's
decision, and it replaces what v2.1 and v2.2 say below about the language switcher.

- **Pages.** The menu is gone from the app's bar, the public footer, every entry card and
  the account settings. The logo row of an entry card keeps its height, so the title below
  it stands where it did.
- **Drop-down** (section 50, was "Language switcher"). The component stays, with a general
  name and both looks. [`dropdown.html`](explorations/2026-12-juice/swiss/dropdown.html)
  draws every state. The globe icon is gone.
- **Language** (section 1, new). The browser rule, in one place, and how Korean text
  breaks.
- **Tokens and section numbers.** No change.

**v2.3** adds a scrollbar and hides the divider until it is wanted. The owner decided the
three rules; [`scrolling.html`](explorations/2026-12-juice/swiss/scrolling.html) draws
every state.

- **Scrollbar** (section 57, new). A thin, short thumb of one length, over the content.
  It shows while something scrolls and hides a moment later. The same everywhere, except
  rows of tabs and chips, which have none.
- **Divider** (section 23). At rest there is no line and no handle: a gap of paper parts
  the panes, and all of it can be grabbed. When the pointer rests on it the line shows,
  and the commit list's thumb moves to the middle and becomes the handle.
- **Tokens.** 14 added: `--delay-intent` and `--delay-linger`, eight for the scrollbar,
  four for the divider's handle. One changed: `--divider-grab-width` is now as wide as
  the smallest pointer target, twice what it was. None was renamed or removed.
- **Section numbers.** "Left to cxthub on purpose" is now 58 and the token index 59.

**v2.2** answers the 25 open points from building the web app against v2.1 (`50a6db3`).
One token was added, `--button-height-touch`; none was renamed, removed or changed.

- **Billing.** The number of seats is a stepper with a field to type in, and its states
  are drawn. A purchase is a sheet. Six more states of a subscription are drawn: the badge
  says how it stands, a note says what to do.
- **On a phone.** Large buttons, and every button of a public page, are
  `--button-height-touch` tall at 800px and below. A name in the app's bar decides where
  the theme goes; the word CXTHub is on public pages and entry cards only.
- **Analytics consent banner.** At most half the window high; its text scrolls and the
  buttons stay. A toast stands above it.
- **Entry cards.** Every one has the language, signed in or not. The sign-in card can have
  "Back". A repository's invitation that no longer works is a card, not a toast.
- **Repository.** Settings have seven sections in a fixed order. What each role may do
  stands on Members. Worktrees, the last upload and storage changes are gone.
- **Public pages.** The language is drawn in the footer. The landing page has plain
  prices, a sample commit list that does not look like links, and larger words in its
  drawing between 801 and 1199px. Pricing no longer marks a "Current plan".
- **Profile and sub-sessions.** What waits for your answer comes first. A sub-session with
  no commit of its own is named after its parent and has no badge.

**v2.1** settled four things cxthub found while applying v2 (`9d38e5f`). No token was
added, renamed or changed.

- **Analytics consent banner.** Accept is the primary button and comes first; Decline
  is outlined, beside it at every width and the same size. This was the owner's decision.
- **What a conversation shows.** One control in both places, on a commit and on the
  whole session: the segmented control.
- **Language switcher.** The app's bar has it when nobody is signed in, between the
  theme toggle and Sign in; at 1199px and below it is a globe.
- **Landing page.** The drawing of the app's menu is now a commit with the parts of the
  sessions behind it, and the spec says what a drawing on a public page shows.

What v2 changed since v1 (`188e75c`):

- **Coverage.** The spec has a section for each of the 25 elements v1 left out, and
  for session lists and forms. Nine new reference pages draw them.
- **Layers.** Tokens are primitives, semantic tokens and component tokens. Every v1
  name still works.
- **Merged values.** Near-duplicate neutrals now share one step: soft and muted
  text, panel, hairline, the dark slab, the mark tint, the warning ground and lane 7
  moved by an amount that is hard or impossible to see.
- **Commit graph.** It matched cxthub at `ae9b270`: merged work was a ring around a
  dot, a squash or rebase merge added a small mark, and the dashed line joined earlier
  versions and picked commits. v2.22 draws this anew.
- **Checks.** `scripts/layers.mjs` keeps raw values and primitives out of the pages
  and the spec, and keeps the coverage table whole.

The values come from the Swiss direction, chosen from the explorations under
[`explorations/`](explorations/); the reference screens are its pages (see
[`patterns/`](patterns/README.md)).

## Layout

```
tokens/
  tokens.css          # the single source of truth, in three layers: primitives (the only raw
                      # values), semantic tokens (light and dark), component tokens; the
                      # theme contract, breakpoints and reduced motion in its header comment
  tokens.json         # the same layers and references for tools, generated from tokens.css
  contrast.json       # every text and UI pair tokens.css is used for, checked in both themes
components/
  SPEC.md             # every component: anatomy, states, tokens, keyboard and screen reader,
                      # breakpoints; how to choose a token; the index of all tokens
  COVERAGE.md         # every cxthub screen: its reference page and its spec sections
emails/
  layout.html         # the frame every e-mail is built from, and its parts
  emails.json         # the words of every e-mail and its sample values
  templates/          # what the server sends, as .html and .txt, with {{name}} for a value
  samples/            # the same with invented values; screenshots/ shows them
patterns/             # points to the reference screens
explorations/         # dated explorations; kept for the record, never imported
scripts/
  check-push.sh       # the checks every push must pass (see CLAUDE.md)
  contrast.mjs        # WCAG 2.2 contrast of every pair in a contrast.json
  emails.mjs          # writes the e-mails from the frame and the words; --check compares them
                      # and their values with tokens.css
  layers.mjs          # raw values only in the primitives, no primitive in a page or the spec,
                      # no empty cell in COVERAGE.md
  token-css.mjs       # reads tokens.css for the other scripts
  tokens.mjs          # writes tokens.json from tokens.css; --check compares them
```

The Swiss pages show every component in place, with its states.

## Black and white

Every black in the system is the black of the CXTHub logo, `#2F2F2F`: text and
ink in the light theme, the ground in the dark theme. The logo's light-theme file
fills `rgb(47,47,47)` and `rgb(49,49,49)`; rendered at 24 to 256px its dark
pixels average about `#303030`, one or two levels from `#2F2F2F`, which is the
value used. White is a soft neutral `#F8F8F6`: the light theme's ground and the
dark theme's text. Every other neutral (muted text, panels, rules, the selected
row, the dark theme's slab) is derived from these two ends, and every pair is
measured.

The traced logo on the reference pages is filled with ink and cuts the dog out,
so it sits on the soft white as it does on pure white. cxthub's own
`cxt-logo-light-theme.svg` paints a white square behind the drawing; on
`#F8F8F6` that square shows as a faint lighter box, so cxthub needs a version of
the file without it (the same drawing, not a redraw). Its dark-theme file is a
near-white square and needs the same.

To keep 3:1 against paper, panel and the ink fill in both themes, the agent
colors moved slightly from cxthub's `toolDisplay.ts`: Claude `#d97757` to
`#cd6c4c`, Codex `#5e68f0` to `#6874fd`.

## Changing the system

- **To change a value**, change the primitive it comes from, or point the semantic
  token at another primitive. Every screen follows.
- **For a new element**, take a semantic token whose job fits; then, if it needs its
  own knob, a component token that points at a semantic one; a new primitive only
  when nothing fits, with a short reason beside it. See section 1 of `SPEC.md`.
- Adding a token or a component is fine.
- Renaming or removing a token or a component breaks cxthub. The commit message
  then starts with `Breaking:` and names what changed, for example
  `Breaking: rename --color-ink-soft to --color-ink-secondary`.
- Changing a value is not breaking, but it changes cxthub's screens at its next
  pin: say what changed and why in the commit message.
- After any change to `tokens/tokens.css`, run `node scripts/tokens.mjs`.
  `scripts/check-push.sh` fails when `tokens.json` is out of date, when a raw value
  or a primitive is used outside its layer, or when a color pair fails.

## How cxthub uses it

cxthub (`frontend/web`) does not import this repository at run time. A script in
cxthub copies `tokens/tokens.css` and `components/SPEC.md` into its tree at a
pinned commit of this repository, and its CI checks that the copies are in sync
with that commit. Changing the design is therefore two steps: change it here,
then bump the pinned commit in cxthub and let the sync check pass.

A script that reads a time from the style sheet has to expect both units. A production build
shortens `800ms` to `.8s`; read without its unit, that is 0.8 ms, and what should have
stayed for a moment is gone before anybody sees it.

## Contributing

Read [`CLAUDE.md`](CLAUDE.md): it holds the rules for anyone, person or agent,
working here. Every push must pass `scripts/check-push.sh`.

## License

This repository is MIT-licensed. See [`LICENSE`](LICENSE).

The CXTHub name, the logo and the dog drawings are not covered by it: see [`TRADEMARKS.md`](TRADEMARKS.md).
