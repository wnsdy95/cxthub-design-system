# CXTHub design system

The visual language of [CXTHub](https://cxthub.io): design tokens, a component
specification and reference mock-ups for the landing page, pricing and billing,
and the web app.

CXTHub keeps Claude Code and Codex sessions with the Git commits they produced.
This repository decides how that product looks and feels.

## Status

**Exploring directions.** Three visual directions are mocked up under
[`explorations/2026-12-directions/`](explorations/2026-12-directions/). The owner
picks one (or a mix); only then are tokens and components written. Nothing here
is stable yet, and nothing here is used by cxthub yet.

## Planned layout

```
tokens/
  tokens.css          # the single source of truth: color, type, space, radius, shadow,
                      # motion, as CSS custom properties, light and dark
  tokens.json         # the same values for tools (generated from tokens.css)
components/
  SPEC.md             # every component: anatomy, states, tokens used, accessibility
  *.html              # a static reference page per component
patterns/             # landing, pricing, billing and app screens built from the components
explorations/         # dated explorations; kept for the record, never imported
scripts/
  check-push.sh       # the checks every push must pass (see CLAUDE.md)
  contrast.mjs        # WCAG 2.2 contrast checks of every token pair in use
```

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
