# Patterns

The reference screens for v1 are the Swiss pages. They show the components of
[`components/SPEC.md`](../components/SPEC.md) together, in both themes, at 1440px
and 375px:

| Screen | File | What it shows |
|---|---|---|
| Landing | [`landing.html`](../explorations/2026-12-juice/swiss/landing.html) | public header and footer, the display line, command lines, a graph excerpt |
| Pricing | [`pricing.html`](../explorations/2026-12-juice/swiss/pricing.html) | plan cards, the monthly or yearly control, the comparison table |
| Billing | [`billing.html`](../explorations/2026-12-juice/swiss/billing.html) | app top bar, summary, seat stepper, storage meter, notices, the cancel sheet, page states |
| App | [`app.html`](../explorations/2026-12-juice/swiss/app.html) | top bar, side menu and drawer, commit cards and graph, the context pane, segment switcher, conversation, the divider, page states |
| Graph rules | [`graph.html`](../explorations/2026-12-juice/swiss/graph.html) | the commit graph and the segment switcher: rules and specimen sheets |

They live under `explorations/` because that is where Swiss was chosen; they load
`tokens/tokens.css` through `swiss/swiss.css`, which only maps their older names
to the v1 tokens. Treat them as pictures of the spec: when a page and
`SPEC.md` disagree, `SPEC.md` wins and the page is fixed.

Patterns of their own (a settings form, a members list) come here when a later
version specifies them; see the list at the end of `SPEC.md`.
