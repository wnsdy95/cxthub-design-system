# Three landing-page directions made with Juice (December 2026)

Three more directions for the CXTHub landing page, one per style the owner chose.
Juice designed them; nothing here was designed by hand. The three hand-made
directions (Core, Greenbar, Duet) in `../2026-12-directions/` are unchanged.

| Folder | Style | How it differs from the other two |
|---|---|---|
| [`swiss/`](swiss/index.html) | Swiss typographic minimalism (type and grid only) | The plainest: a black hero band, then white space ruled by a grid, Arimo with Roboto Mono, and small abstract line figures. No photographs, no color. |
| [`editorial/`](editorial/index.html) | Editorial design (magazine, newspaper) | The fullest: a cream page with an issue bar, serif headlines (Fraunces, Newsreader), a pull quote, product screens in panels and a dark footer with a large wordmark. |
| [`technical/`](technical/index.html) | Technical drawing style (grid lines, annotations, monospace type) | The densest: a dark drafting sheet in JetBrains Mono only, cyan rules, bracketed step tags and a plan table like a spec sheet. |

Each page is Juice's page 1:1. The only changes are the fact corrections listed
below and characters written as entities for the push checks. Fonts,
colors, spacing, sizes, copy, sections and effects are as Juice made them.

## Swiss — `swiss/`

**Facts changed**

- `$ cxt session` (under two figures) became `$ cxt segments`. cxt has no
  `session` command; `cxt segments` shows the sessions of the folder cut at
  their commits.
- The label "MODELS" (and its section's accessible name) became "AGENTS":
  Claude Code and Codex are coding agents, not models.

**Not met yet**

- Light only: with a dark system setting the page stays white. No theme toggle.
- 375 px: no sideways scroll.
- Text below WCAG AA: the "OPEN SOURCE" and "AGENTS" labels, `#e4e4e4` on white,
  1.27:1; the muted lead texts, `#777` on white, 4.48:1 (four texts).

**Left as Juice made it, worth a look:** the figure's menu reads REPOSITORIES,
SETTINGS, LOGOUT (the web app says "Sign out"); the footer says "All rights
reserved."

## Editorial — `editorial/`

**Facts changed**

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

**Not met yet**

- Light only: with a dark system setting the page stays cream. No theme toggle.
- 375 px: the page scrolls sideways by 92 px (header buttons, footer command,
  footer wordmark). The real mask text is longer than `***MASKED***` and runs
  past its panel there too.
- Text below WCAG AA: terminal comments `#595959` on the terminal, 2.34:1;
  grey `#888` on cream, 3.23 to 3.49:1 (commit hashes, a sidebar item, the
  "not covered" note, the three-dot mark); code strings `#687a3d` on the panel, 4.37:1.
- axe at 375 px: a scrollable code region cannot take keyboard focus.

**Left as Juice made it, worth a look:** "Issue No. 001" and "Git-Native Agent
Memory" in the issue bar; the lines printed under `cxt setup` and `cxt push`
are Juice's illustration, not cxt's real output (`cxt push` itself is a real
command).

## Technical — `technical/`

**Facts changed**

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

**Not met yet**

- Dark only: with a light system setting the page stays dark. No theme toggle.
- 375 px: the page scrolls sideways by 18 px (the setup panel). The plan table
  scrolls on its own, as designed, and axe flags that region as not focusable.
- Text below WCAG AA: tool details `#565d69` on `#0e1015`, 2.87:1; step numbers
  `#8b919c` on the highlighted row, 3.00:1; statuses, captions and ledger
  numbers `#6e7582`, 3.97 to 4.11:1 (about 30 texts); `[PUSH]` `#5eb4d0` on the
  highlighted row, 4.04:1.

**Left as Juice made it, worth a look:** the FAQ answers "Is CXTHub open
source?" with "Yes."

## All three

- "Open source": the brief says "The source code is open." The pages say "open
  source" in places. Only the MIT and "every repository" claims were corrected;
  see `LICENSING.md` in cxthub for what is open source and what is source-available.
- All three use inline JavaScript (reveal motion, accordions, the price switch,
  copy buttons). The repository's mock-up rule asks for HTML and CSS only; the
  scripts stay because the pages are kept 1:1.
- External assets: Google Fonts only. No scripts, font files or images are
  loaded from elsewhere.
- How it was measured: each page at 1440 and 375 px, in light and dark system
  settings, looked at from top to bottom; every visible text measured against
  what is drawn behind it with the WCAG 2.2 formula, plus axe. `scripts/contrast.mjs`
  reads token pairs from a `contrast.json` next to a stylesheet; these pages have
  none, and no `contrast.json` was added, because their pairs below AA would fail
  the repository check. The light and dark, 375 px and AA rules apply once the
  owner picks a direction.
- Juice's terms (section 2, updated December 10, 2026) assign the output,
  images included, to the customer, who may publish, distribute and license it
  without attribution. No photographs are committed.
- Facts come from the brief and from cxthub's `en.ts`, `LICENSING.md`, the `cxt`
  command list and its source.

## How to make them again

Juice MCP server, model `juice-1`, one `create_generation` call per style,
without `count`. Each prompt is the style line, a blank line, then the brief,
word for word. Generations of this run: Swiss `gen_md3xdKvWITn_-gepCRSS_Lgj`,
Editorial `gen_8wdL2nTDJAxSmrrnSrZxprLn`, Technical `gen_MttcJZHjtnCz51H_Ym6DFMJ-`
(December 21, 2026). The HTML was downloaded from each generation's `html_url`
unchanged before the corrections above.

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
