# Rules for this repository

These rules apply to every agent and person working in
`wnsdy95/cxthub-design-system`.

## Language

Everything in the repository is English: files, comments, commit messages and
mock-up copy.

## Git

- Commit straight to `main`; this repository does not use pull requests unless
  the owner says otherwise.
- Commit with the generic identity:
  `git -c user.name=Claude -c user.email=noreply@anthropic.com commit`
  and end the message with the attribution trailers your session gives you.

## No private data

Never write:

- a person's private account name;
- an email address other than `noreply@anthropic.com`;
- a local home path (`/Users/...`, `/home/...`, `C:\Users\...`);
- a model name.

Sample data in mock-ups uses invented names (alex, mina, acme-labs and so on).

## Check before every push

Run `scripts/check-push.sh` and check its exit code. It fails when the staged
diff or the tree:

- holds a home path: `/Users/` or `/home/` followed by a letter, or `C:\` and `Users\`;
- holds an email address other than the noreply one;
- matches `s+wyg|rii+do|team-context-save-+fork|jy+min` (case-insensitive);
- holds a character outside `[\x00-\x7F]` other than typographic punctuation
  (em dash, arrows, ×, −, ’ “ ”) and ©. No Korean anywhere. In HTML, write any
  other character as an entity (`&middot;`, `&hellip;`);
- has a `tokens/tokens.json` that is out of date (`scripts/tokens.mjs`);
- holds a raw color, size or duration, or names a primitive token, outside the
  primitive layer of `tokens/tokens.css` (`scripts/layers.mjs`);
- has a color pair below WCAG 2.2 AA (`scripts/contrast.mjs`);
- has an e-mail that is out of date, or one whose written-out values are not the
  tokens' (`scripts/emails.mjs`). E-mail programs drop custom properties, so
  `emails/` is the one other place that holds raw values.

Do not push when it fails. Fix the cause; never weaken the check to pass.

## License

The repository is MIT-licensed. Do not add files under another license.

## Mock-ups

- Static HTML and CSS only. Google Fonts are allowed in explorations; no other
  external assets. Icons and figures are inline SVG.
- Every screen supports light and dark (`prefers-color-scheme` plus a toggle),
  works at 1440 px and 375 px, and meets WCAG 2.2 AA, measured with
  `scripts/contrast.mjs` rather than guessed. Focus is always visible.
- Use real copy from cxthub's `frontend/web/src/i18n/locales/en.ts` where it
  exists. No lorem ipsum.
