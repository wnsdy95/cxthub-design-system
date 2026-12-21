# CXTHub design system

The visual language of [CXTHub](https://cxthub.io): design tokens, a component
specification and reference mock-ups for the landing page, pricing and billing,
and the web app.

CXTHub keeps Claude Code and Codex sessions with the Git commits they produced.
This repository decides how that product looks and feels.

## Status

**v1: tokens and component spec.** cxthub copies `tokens/tokens.css` and
`components/SPEC.md` at a pinned commit.

The values come from the Swiss direction, chosen from the explorations under
[`explorations/`](explorations/); the reference screens are its pages (see
[`patterns/`](patterns/README.md)).

## Layout

```
tokens/
  tokens.css          # the single source of truth: color, status, agent, lane, graph, type,
                      # space, radius, border, focus, shadow, motion, z-index, layout;
                      # light and dark; the theme contract, breakpoints and reduced motion
                      # in its header comment
  tokens.json         # the same values for tools, generated from tokens.css
  contrast.json       # every text and UI pair tokens.css is used for, checked in both themes
components/
  SPEC.md             # every component: anatomy, states, tokens, keyboard and screen reader,
                      # breakpoints; and what cxthub renders that it does not cover yet
patterns/             # points to the reference screens
explorations/         # dated explorations; kept for the record, never imported
scripts/
  check-push.sh       # the checks every push must pass (see CLAUDE.md)
  contrast.mjs        # WCAG 2.2 contrast of every pair in a contrast.json
  tokens.mjs          # writes tokens.json from tokens.css; --check compares them
```

A static reference page per component (`components/*.html`) is planned; until
then the Swiss pages show every component in place.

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

- Adding a token or a component is fine.
- Renaming or removing a token or a component breaks cxthub. The commit message
  then starts with `Breaking:` and names what changed, for example
  `Breaking: rename --color-ink-soft to --color-ink-secondary`.
- Changing a value is not breaking, but it changes cxthub's screens at its next
  pin: say what changed and why in the commit message.
- After any change to `tokens/tokens.css`, run `node scripts/tokens.mjs` and
  `node scripts/contrast.mjs`; `scripts/check-push.sh` fails when `tokens.json`
  is out of date.

## How cxthub uses it

cxthub (`frontend/web`) does not import this repository at run time. A script in
cxthub copies `tokens/tokens.css` and `components/SPEC.md` into its tree at a
pinned commit of this repository, and its CI checks that the copies are in sync
with that commit. Changing the design is therefore two steps: change it here,
then bump the pinned commit in cxthub and let the sync check pass.

## Contributing

Read [`CLAUDE.md`](CLAUDE.md): it holds the rules for anyone, person or agent,
working here. Every push must pass `scripts/check-push.sh`.

## License

This repository is MIT-licensed. See [`LICENSE`](LICENSE).

The CXTHub name, the logo and the dog drawings are not covered by it: see [`TRADEMARKS.md`](TRADEMARKS.md).
