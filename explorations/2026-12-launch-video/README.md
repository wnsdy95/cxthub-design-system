# Launch video (December 2026)

A silent film of about a minute for CXTHub's launch: one agent window becomes hundreds, and then each part of them lands on
the commit it made. The words are on the screen, so it works without sound.

The film is a page that draws one frame for a given time (`src/film.js`). Nothing is recorded in real time, so the same
source always gives the same frames.

## Render it

You need Node 20 or later, ffmpeg, and Playwright with its Chromium (it is not a dependency here; if Node does not find
it, set `NODE_PATH`).

```sh
npm install                                 # the two fonts
node render.mjs stills 3,9.5,32             # single frames, at these seconds, into out/stills
node render.mjs rough                       # 960x540, 30 fps
node render.mjs rough --from 20 --to 26     # a part of it
node render.mjs master                      # 1920x1080, 60 fps
node render.mjs portrait                    # 1080x1350, 60 fps
node render.mjs captions                    # out/cxthub-launch.srt
python3 flicker.py out/cxthub-launch-rough.mp4 30   # needs numpy; the last number is the frame rate
```

Everything goes to `out/`, which is not committed. For a preview in a browser, serve the root of the repository with any
static server and open `/explorations/2026-12-launch-video/index.html?play`.

## What is where

| File | What it holds |
|---|---|
| `src/story.js` | every line with its times, the conversations, the commits |
| `src/windows.js` | scenes 1 to 5: the windows, the copies, the camera |
| `src/graph.js` | scene 6: the cuts, the flight, the graph, the open commit |
| `src/calendar.js` | scene 7: the commits become days |
| `src/activity.js` | the numbers of scene 7 |
| `src/film.js` | the band with the lines, scenes 8 and 9, motion blur |
| `flicker.py` | checks that nothing flashes more than three times a second over a large area |

## The 30-second demo

`--film handoff` makes a second, shorter film with the same commands, for example
`node render.mjs master --film handoff`. It lasts 36.5 seconds. The picture is cut in two: alex works
on the light half and mina on the dark one. The cut moves to whoever is at work and shows how their code changes, stands in
the middle as `main` when the branches merge, and lets alex's words through when mina's agent looks for them. It closes on CXTHub's own page of that commit, which both
of them see.

| File | What it holds |
|---|---|
| `src/handoff-story.js` | the lines, the quotes, the code of both screens, the commits |
| `src/handoff.js` | the drawing |
| `src/handoff-words.png` | alex's message on CXTHub's own page of that commit, as mina saw it |
| `src/handoff-page.png` | the page at the end: the left part from alex's account in the light theme, the right part from mina's in the dark one |

It shows what happened. On 2026-12-27 Claude Code sessions ran on a test repository, for two people with separate accounts
on a CXTHub server built from its source. alex and mina each worked on a branch at the same time, and both branches were
merged into main. The film shows their work one after the other. mina's agent then got a question whose prompt did not
mention earlier sessions. That question was asked five times, each in a new session: four answers quoted alex's reason and
one missed it. The film shows one of the four.

The code is the code of the commits, the prompts and answers are quoted from the records, `...` marks what was left out, and
waiting was cut; the film says so. What a change does was measured by running the code before and after it: an order whose
charge times out is sent three times by the old code and once by the new, and an amount of 4200 reads `42.00` with
the old code, while the new code adds the sign of the order's currency and writes `4,200` for yen. The two code screens are drawings, not recordings of an editor. The page at
the end is real and was put together from two screenshots of 2026-12-28, one of each account. For them the same sessions
were uploaded again to a fresh database, because the first one had been cleared. The
sessions ran under separate accounts and home folders on one machine. The server ran on one computer, and a small program
there stood in for the few GitHub reads it makes.

## The demo for researchers

`--film research` makes a third film with the same commands, also 32 seconds. It looks different from the other two on
purpose: a dark ground, no windows and no computers. The proof is found in dots, and every step of the way leaves a mark on
one line. The code on GitHub shows two of the marks, the commits; CXTHub keeps the steps that led to them.

| File | What it holds |
|---|---|
| `src/research-story.js` | the lines, the quotes, the steps and the lines of the proof |
| `src/research.js` | the drawing |
| `src/research-page.png` | CXTHub's own page of the second commit, as a visitor who is not signed in saw it |

It was made like the demo above, on 2026-12-27, with Lean 4.33.0 and a repository that was public on the CXTHub server. Lean
accepts the proof, and `#print axioms` lists only `propext` and `Quot.sound`. The mathematics is an exercise, not a result.
A first run was thrown away, because its script merged two seconds after the agent's commit and CXTHub then linked a part of
the conversation to the merge. The line shows ten steps chosen from the record, in
their order. The film's short names for them are its own; the words in the typewriter face are quoted. In the proof, blue
marks what came from alex and orange what the agent found first. The record holds the prompts, the answers, the commands and what
they printed. It does not hold what a model worked out without writing it down, known secret formats are masked, and only
what the author pushed is there: it shows the work of people who choose to show it, and it is not proof that nothing is
missing.

## Before the master

Which days were active, and how much, is one person's own record and is not in the repository. It is read from
`activity.local.json`, which Git ignores; `src/activity.js` shows its form. Without the file the calendar shows
placeholder days, and `render.mjs` refuses to make a master.

## Facts on screen

- 65,285,825 output tokens in the last year, 38 active days and a longest streak of 30 days, up to 2026-12-27, from a
  CXTHub profile page. They are output tokens only.
- 34.9% and 50.0% are medians from table 3 of Meta-Harness, arXiv 2603.28052. There an agent searches for a better
  harness for another model; the figures are the accuracy of what it found, on one text-classification task. The paper did not test CXTHub, and the small print says so.
- The people, the code and the commits are invented. The conversation behind the opened commit is the example of
  CXTHub's own landing page.

## Look

Colors come from `tokens/tokens.css` at run time; there is no raw color in the source. The graph, the open commit and
the calendar follow `components/SPEC.md` sections 29, 30 and 43. The fonts are Arimo and Roboto Mono. The logo is not
covered by the repository's license; see `TRADEMARKS.md`.
