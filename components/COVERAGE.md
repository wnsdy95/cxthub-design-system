# Coverage: every cxthub screen and its reference

At least one row for each route kind in cxthub's `frontend/web/src/route.ts` at
commit `ae9b270`, and one for the landing page. The pages are in
`explorations/2026-12-juice/swiss/`; the numbers are sections of
[SPEC.md](SPEC.md). Coverage is done when no cell is empty.

Every page below is drawn in light and dark and checked at 375px and at 1440px:
axe, rendered contrast, no sideways overflow, and the theme switch.

Sections 1, 6, 7, 8, 14, 21 and 28 (foundations, buttons, links, inputs, badges,
notices, page states) apply to every row and are not repeated.

## Pages

| Route kind | Screen | Reference page | SPEC sections | Same layout as |
|---|---|---|---|---|
| none (the address `/`) | Landing, signed in or not | [landing.html](../explorations/2026-12-juice/swiss/landing.html) | 2, 9, 10, 20, 22, 25, 29, 36, 50 | its own; signed in, only the header's actions differ |
| `pricing` | Pricing | [pricing.html](../explorations/2026-12-juice/swiss/pricing.html) | 2, 9, 12, 20, 25, 36, 50 | its own |
| `legal` | Terms of service; Refund and automatic renewal | [legal.html](../explorations/2026-12-juice/swiss/legal.html), [#refund](../explorations/2026-12-juice/swiss/legal.html#refund) | 2, 53 | its own; both documents share it |
| `guide` | Guide for teams: the overview, a page for each part, and the articles, with the screens of the app drawn as text | [guide.html](../explorations/2026-12-juice/swiss/guide.html) | 2, 4, 22, 41, 53, 63 | its own; every page and article shares it |
| `user`, a person | A profile: repositories, token activity; on your own, first the transfer requests and the invitation inbox | [profile.html](../explorations/2026-12-juice/swiss/profile.html) | 3, 30, 31, 48, 49, 52 | its own (the profile layout) |
| `user`, an organization | Repositories, teams, people, policies, audit log, storage, settings | [organization.html](../explorations/2026-12-juice/swiss/organization.html) | 3, 11, 31, 40, 41, 48, 49, 52, 56 | the profile layout |
| `account`, section `account` | Account settings | [account.html](../explorations/2026-12-juice/swiss/account.html) | 9, 31, 37, 38, 40, 45, 56 | its own (the account area) |
| `account`, section `billing` | Billing | [billing.html](../explorations/2026-12-juice/swiss/billing.html) | 3, 12, 26, 27, 37, 56 | its own |
| `account`, section `organizations` | Your organizations; create one | [organization.html#create](../explorations/2026-12-juice/swiss/organization.html#create) | 31, 48, 56 | the account area, with a list of spaces |
| `account`, section `enterprises` | Your enterprises; create one | [organization.html#create](../explorations/2026-12-juice/swiss/organization.html#create) | 31, 48, 56 | `account`, section `organizations`, with other words |
| `account`, section `deletions` | Deleted: what can still be restored, and until when | [deletions.html](../explorations/2026-12-juice/swiss/deletions.html) | 20, 27, 28, 37, 48 | the account area, with a list |
| `githubConnections` | GitHub connections | [account.html#github](../explorations/2026-12-juice/swiss/account.html#github) | 9, 22, 27, 37, 47 | the account area |
| `enterprise` | Enterprise: organizations, people, policies, identity, audit log, settings | [organization.html#enterprise](../explorations/2026-12-juice/swiss/organization.html#enterprise), [#identity](../explorations/2026-12-juice/swiss/organization.html#identity) | 11, 27, 31, 37, 39, 40, 41, 45, 48, 49, 56 | the profile layout, as an organization |
| `enterpriseJoin` | Join an enterprise | [organization.html#join](../explorations/2026-12-juice/swiss/organization.html#join) | 33, 48 | the entry card |
| `accountEmail` | What the link in an account e-mail opens: a new password, an address confirmed, a change of address undone, a link that is used up | [entry.html](../explorations/2026-12-juice/swiss/entry.html) | 28, 33, 39, 58 | the entry card |
| `invite` | An invitation's link; a repository's link joins at once and ends in the repository with a toast, or in a card when it no longer works | [entry.html](../explorations/2026-12-juice/swiss/entry.html), [account.html](../explorations/2026-12-juice/swiss/account.html) (Toast) | 33, 49, 54 | the entry card |
| `settingRequest` | A setting-change request's link | [organization.html#request](../explorations/2026-12-juice/swiss/organization.html#request) | 33, 49 | the entry card |
| `device` | Approve a CLI sign-in | [entry.html](../explorations/2026-12-juice/swiss/entry.html) | 33, 34 | the entry card |
| `mcpConsent` | Approve an MCP connection | [entry.html](../explorations/2026-12-juice/swiss/entry.html) | 33, 35 | the entry card |
| `repositoryCreate` | New repository | [repository.html](../explorations/2026-12-juice/swiss/repository.html) | 9, 52, 56 | one column of a form |
| `repository`, tab Sessions | The commit list with the open commit | [app.html](../explorations/2026-12-juice/swiss/app.html), rules in [graph.html](../explorations/2026-12-juice/swiss/graph.html) | 3, 4, 5, 12, 13, 15, 16, 17, 18, 19, 23, 24, 29, 32, 57 | its own (the app) |
| `repository`, tab Code repositories | Connected clones | [repository.html#connections](../explorations/2026-12-juice/swiss/repository.html#connections) | 3, 8, 11, 22, 38, 52 | the app's bar and tabs over one column |
| `repository`, tab Members | People, roles, invite links, what each role may do | [repository.html#members](../explorations/2026-12-juice/swiss/repository.html#members) | 3, 8, 9, 11, 31, 41, 49, 52 | the same |
| `repository`, tab Settings | Visibility, GitHub, permissions, team passphrase, notification delivery, storage, danger zone | [repository.html#settings](../explorations/2026-12-juice/swiss/repository.html#settings) | 3, 8, 11, 37, 38, 40, 46, 47, 52, 56 | the same |
| `repositoryId` | The same repository, found by its number | [app.html](../explorations/2026-12-juice/swiss/app.html), [repository.html](../explorations/2026-12-juice/swiss/repository.html) | as `repository` (3, 4, 5, 52) | `repository`: only the address differs |
| `notFound` | Page not found | [notfound.html](../explorations/2026-12-juice/swiss/notfound.html) | 3, 51 | its own |

## The Sessions tab: what is open

`repository` and `repositoryId` carry one of these selections.

| Selection | Screen | Reference page | SPEC sections | Same layout as |
|---|---|---|---|---|
| `all` | All sessions | [views.html](../explorations/2026-12-juice/swiss/views.html) | 4, 24, 55 | its own (a view) |
| `held` | On Hold | [views.html#held](../explorations/2026-12-juice/swiss/views.html#held) | 4, 20, 55 | a view |
| `waiting` | Waiting | [views.html#waiting](../explorations/2026-12-juice/swiss/views.html#waiting) | 4, 44, 55 | a view |
| `archived` | Archived sessions | [views.html#archived](../explorations/2026-12-juice/swiss/views.html#archived) | 4, 55 | a view |
| `search` | Search results | [views.html#search](../explorations/2026-12-juice/swiss/views.html#search) | 3, 8, 55 | a view |
| `commit` | A commit, its segments and conversation; compared with a base | [app.html](../explorations/2026-12-juice/swiss/app.html), [views.html#commit](../explorations/2026-12-juice/swiss/views.html#commit) | 13, 16, 17, 18, 19, 20, 22, 23, 43, 55 | the app's detail pane |
| `branch` | A branch and its commits | [views.html#branch](../explorations/2026-12-juice/swiss/views.html#branch) | 14, 17, 55 | `commit`: the same pane, a list of commits |
| `worktree` | A worktree and its uncommitted sessions | [views.html#worktree](../explorations/2026-12-juice/swiss/views.html#worktree) | 14, 55 | `branch`, with sessions in place of commits |
| `pull` | A pull request and its commits | [views.html#pull](../explorations/2026-12-juice/swiss/views.html#pull) | 14, 17, 55 | `branch`, with a state badge |
| `details` | Repository details: about, team defaults, secrets | [repository.html#connections](../explorations/2026-12-juice/swiss/repository.html#connections) | 4, 38, 52, 55 | a view |
| `session` | A whole session | [session.html](../explorations/2026-12-juice/swiss/session.html) | 12, 16, 18, 19, 20, 42, 43 | its own (conversation and segments) |

## Parts that are not a route

| Part | Where cxthub shows it | Reference page | SPEC section |
|---|---|---|---|
| Sign-in card | in place of a page that needs an account | [entry.html](../explorations/2026-12-juice/swiss/entry.html) | 33 |
| Drop-down | not used on a page now in its look for a bar; its look on paper picks roles and how long an invite link lasts | [dropdown.html](../explorations/2026-12-juice/swiss/dropdown.html) | 50 |
| Analytics consent banner | over the public pages and the app | [entry.html](../explorations/2026-12-juice/swiss/entry.html) | 36 |
| Repository switcher, create menu, account menu | the app's bar | [repository.html](../explorations/2026-12-juice/swiss/repository.html) | 9, 32 |
| Toast | the app; above the analytics band while that is open | [account.html](../explorations/2026-12-juice/swiss/account.html), [entry.html](../explorations/2026-12-juice/swiss/entry.html) | 54 |
| App error | in place of a screen that broke | [notfound.html](../explorations/2026-12-juice/swiss/notfound.html) | 51 |
| Back from GitHub, in the other tab | after choosing repositories on GitHub | [account.html#github](../explorations/2026-12-juice/swiss/account.html#github) | 47 |
| Scrollbar | everything that scrolls, except rows of tabs and chips | [app.html](../explorations/2026-12-juice/swiss/app.html) (moving), [scrolling.html](../explorations/2026-12-juice/swiss/scrolling.html) (every state) | 57 |
| Divider: the line and its handle | between the commit list and the open commit, wider than 960px | [app.html](../explorations/2026-12-juice/swiss/app.html) (moving), [scrolling.html](../explorations/2026-12-juice/swiss/scrolling.html) (every state) | 23 |
| Sheet | the checkout, cancelling a subscription, leaving with unsaved changes, and every question before something that cannot be undone | [billing.html](../explorations/2026-12-juice/swiss/billing.html), [repository.html](../explorations/2026-12-juice/swiss/repository.html) (leaving) | 26, 27, 40 |
| Notices above a page | every page: the band while the server is down, a planned maintenance, a change of the terms | [entry.html](../explorations/2026-12-juice/swiss/entry.html), [maintenance.html](../explorations/2026-12-juice/swiss/maintenance.html) (the band) | 21, 60 |
| Maintenance page | in place of the app while the server is down | [maintenance.html](../explorations/2026-12-juice/swiss/maintenance.html) | 59, 60 |
| Maintenance band | above every page that was open when the server went down | [maintenance.html](../explorations/2026-12-juice/swiss/maintenance.html), [app.html](../explorations/2026-12-juice/swiss/app.html) (above a page) | 59, 60 |
| Loading: the pieces and the shapes | wherever something is read, see the table below | [loading.html](../explorations/2026-12-juice/swiss/loading.html), [app.html](../explorations/2026-12-juice/swiss/app.html) (a page whose parts arrive one after another) | 28 |
| Asking a silent server again | in place of the page, before it is clear what is wrong | [notfound.html](../explorations/2026-12-juice/swiss/notfound.html) | 28 |
| Theme toggle in the account menu | the app on a phone, signed in | [app.html](../explorations/2026-12-juice/swiss/app.html), [account.html](../explorations/2026-12-juice/swiss/account.html), [repository.html](../explorations/2026-12-juice/swiss/repository.html) | 3, 9, 10 |
| E-mails: invitation, setting change request, added by a GitHub team, the four about a deletion, audit log delivery stopped, lost access, GitHub teams that cannot be read, the four about an account's address and password, general notice, payments continue or stopped after a restore | sent by the server; the four about an account come from the sign-in service for now | [emails/README.md](../emails/README.md), [layout.html](../emails/layout.html) | 58 |

## What stands in for what is still being read

The rules are in section 28 of the spec, every shape is on
[loading.html](../explorations/2026-12-juice/swiss/loading.html). "Component" is the file in
cxthub's `frontend/web/src/components/`.

| Place | Component | What it gets | Rows |
|---|---|---|---|
| The repository page, as a member and as a visitor | `Dashboard`, `PublicBrowse`, `AnchoredView` | the whole page as in [app.html](../explorations/2026-12-juice/swiss/app.html), Nothing is there yet | each part as below |
| Side menu | `AnchoredMenu` | numbers; rows of worktrees, branches and pull requests | 2, 4, 3 |
| The tabs' numbers | `AppBar` | numbers | none |
| Commit list | `AnchoredGraph` | commit rows | 8 |
| Sessions of a commit in the list | `AnchoredGraph` | one line in the row that is there | none |
| Open commit | `AnchoredCommitPane`, `EventStream` | one segment, then the conversation | 1 |
| A whole session | `AnchoredSessionView` | the title and its line, then the conversation | none |
| All sessions, waiting, archived | `AnchoredView` | session rows | 8, or the number in the menu |
| Search | `AnchoredView` | session rows | 3 |
| A profile, an organization, an enterprise | `UserProfile`, `OrganizationProfile`, `EnterpriseFrame` | the head | none |
| Repositories of a person or a space | `UserProfile` | cards | 3 |
| People | `OrganizationProfile`, `EnterpriseProfile` | people | 3, or the tab's number |
| Teams, organizations of an enterprise, connected applications, domains, group rules, sign-in assurances, account pages, GitHub connections | `OrganizationTeams`, `EnterpriseProfile`, `MCPApplications`, `EnterpriseDomains`, `EnterpriseGroups`, `EnterpriseCredentialAssurances`, `AccountPages`, `GitHubConnections` | rows of a settings page | 3 |
| Signed-in browsers, CLI tokens, upload tokens | `Settings`, `UploadTokens` | rows of a settings page | 3 |
| Deletions, notification history, audit log: the list ends the page | `Deletions`, `NotificationHistory`, `SpaceParts` | rows of a settings page, without the button where there is none | 8 |
| Settings of an organization and of an enterprise's sign-in, access, retention and recovery | `OrganizationProfile`, `EnterpriseSAML`, `EnterpriseIdentity`, `EnterpriseAccessPolicy`, `EnterpriseAuditSink`, `EnterpriseIPAllowlist`, `EnterpriseRetention`, `EnterpriseOwnerRecovery` | a form section | none |
| Provisioned identities | `EnterpriseSCIM` | a form section, then the table | 3 |
| Storage of a space and of a repository | `StorageUsage`, `RepositoryStorage` | numbers; a line and an empty track | none |
| Billing | `BillingWaiting` | [billing.html](../explorations/2026-12-juice/swiss/billing.html), Loading: the next payment and one subscription | 1 |
| Token activity | `TokenActivity` | token activity | none |
| The page before the first answer, a link in an account e-mail, invitations, joining an enterprise, a setting change request, a connection request | `App`, `AccountEmail`, `CollaborationInvitations`, `EnterpriseJoin`, `SettingChangeRequest`, `MCPConsent` | one line | none |
| Load more, a call between agents that is opened | `AnchoredEvents`, `AgentExchangeRow` | the button, or one line in place of it | none |

## Keeping it true

`scripts/layers.mjs` fails when a cell is empty, when a link leads to a page or an
anchor that is not there, or when a section number is not in SPEC.md. When cxthub
gains a route kind, add its row here first, then draw what the row still lacks.
