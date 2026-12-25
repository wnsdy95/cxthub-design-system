# Patterns

The reference screens for v2 are the Swiss pages. They show the components of
[`components/SPEC.md`](../components/SPEC.md) together, in both themes, at 1440px
and 375px:

| Screen | File | What it shows |
|---|---|---|
| Landing | [`landing.html`](../explorations/2026-12-juice/swiss/landing.html) | public header and footer, the display line, command lines, a drawing of a commit and its sessions, a sample commit list |
| Pricing | [`pricing.html`](../explorations/2026-12-juice/swiss/pricing.html) | plan cards, the monthly or yearly control, the comparison table |
| Billing | [`billing.html`](../explorations/2026-12-juice/swiss/billing.html) | app top bar, summary, seat stepper and its states, storage meter, notices, the checkout and cancel sheets, the states of a subscription, page states |
| App | [`app.html`](../explorations/2026-12-juice/swiss/app.html) | top bar (signed in or not), side menu and drawer, commit cards and graph, the context pane, segment switcher, conversation, the scrollbar and the divider, page states |
| Session views | [`views.html`](../explorations/2026-12-juice/swiss/views.html) | all sessions, on hold, waiting, archived, search; a commit's extra parts; branch, worktree and pull request |
| Session | [`session.html`](../explorations/2026-12-juice/swiss/session.html) | a whole session, every part of a conversation, Markdown, calls between agents |
| Repository | [`repository.html`](../explorations/2026-12-juice/swiss/repository.html) | settings and form controls, the question before unsaved changes are lost, members, invites and roles (as a table and as a list), details, the switcher and the bar's menus, the bar on a phone, creating, a visitor's view |
| Account | [`account.html`](../explorations/2026-12-juice/swiss/account.html) | account settings with links to the sections, the list of pages beside them, upload tokens, photo upload, notification delivery, GitHub connections, toast |
| Deleted | [`deletions.html`](../explorations/2026-12-juice/swiss/deletions.html) | what can still be restored: every state of a row, the sheets, the page's other states |
| Profile | [`profile.html`](../explorations/2026-12-juice/swiss/profile.html) | transfer requests and the invitation inbox, repository cards, the activity heatmap, avatars |
| Organization | [`organization.html`](../explorations/2026-12-juice/swiss/organization.html) | the head of a space, whole and as one line; people, teams, policies, audit log, storage; a table that is wider than its box; enterprise and identity; invitations; setting-change requests |
| Entry | [`entry.html`](../explorations/2026-12-juice/swiss/entry.html) | the sign-in card, the page a link in an account e-mail opens, device approval, MCP consent, invitations, the analytics choice, also with a toast; the notices above a page |
| Legal | [`legal.html`](../explorations/2026-12-juice/swiss/legal.html) | long documents |
| Guide | [`guide.html`](../explorations/2026-12-juice/swiss/guide.html) | pictures of the app with numbers, terminals, steps |
| Not found | [`notfound.html`](../explorations/2026-12-juice/swiss/notfound.html) | 404, the app error, a silent server asked again, private or missing |
| Maintenance | [`maintenance.html`](../explorations/2026-12-juice/swiss/maintenance.html) | the page in place of the app while the server is down, in every state; the countdown, large and small; the band above a page that was open |
| Scrollbar and divider | [`scrolling.html`](../explorations/2026-12-juice/swiss/scrolling.html) | every state of both, standing still, and the way from one to the other |
| Drop-down | [`dropdown.html`](../explorations/2026-12-juice/swiss/dropdown.html) | the drop-down on paper and on the slab, in every state |
| Loading | [`loading.html`](../explorations/2026-12-juice/swiss/loading.html) | the pieces of a skeleton, every shape beside its content, fewer and more rows than were drawn, one line instead |
| Graph rules | [`graph.html`](../explorations/2026-12-juice/swiss/graph.html) | the commit graph and the segment switcher: rules and specimen sheets |

Which page shows which cxthub screen is in
[`components/COVERAGE.md`](../components/COVERAGE.md).

They live under `explorations/` because that is where Swiss was chosen; they load
`tokens/tokens.css` through `swiss/swiss.css`, and the newer ones share
`swiss/components.css`. A page uses semantic and component tokens only, checked by
`scripts/layers.mjs`. Treat the pages as pictures of the spec: when a page and
`SPEC.md` disagree, `SPEC.md` wins and the page is fixed.
