#!/usr/bin/env bash
# Checks the staged diff and the whole tree for private data and stray characters.
# Exit 0 when clean, 1 when something matches. Run before every push.
set -u
cd "$(git rev-parse --show-toplevel)" || exit 2
fail=0

# Patterns are built from pieces so this file does not match itself.
U='/Us''ers/[A-Za-z]'; H='/ho''me/[a-z]'; W='C:\\\\Us''ers\\\\'
P='s+w''yg|ri''i+do|team-context-save-+f''ork|j''y+min'
EMAIL='[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}'

# One path per line; NUL-separated for xargs, because BSD xargs (macOS) has no -d. Pictures, videos and fonts are not text.
files=$(git ls-files -co --exclude-standard | grep -v '\.png$\|\.jpg$\|\.webm$\|\.mp4$\|\.mov$\|\.woff2\?$\|\.DS_Store$')
each() { printf '%s\n' "$files" | tr '\n' '\0' | xargs -0 "$@"; }
if [ "$(each cat -- | wc -c)" -eq 0 ]; then echo "FAIL the tree could not be read"; exit 2; fi

scan() { # label, grep args...
  local label=$1; shift
  local out
  out=$( { git diff --cached -U0 | grep -nE "$@"; each grep -nHE "$@" -- /dev/null; } )
  if [ -n "$out" ]; then echo "FAIL $label"; echo "$out" | head -20; fail=1; fi
}
scan "home path" "$U|$H|$W"
scan "blocked name" -i "$P"
out=$( { git diff --cached -U0; each cat --; } | grep -oE "$EMAIL" | grep -v '^noreply@anthropic\.com$' | sort -u)
if [ -n "$out" ]; then echo "FAIL email"; echo "$out"; fail=1; fi

# Non-ASCII: allow only typographic punctuation and the copyright sign. A file that is not valid UTF-8 stops perl, and
# the files after it would go unread, so a perl that fails is a failure of the check.
if ! out=$(each perl -CSD -ne '
  my $l = $_; $l =~ s/[\x{2014}\x{2190}-\x{21FF}\x{00D7}\x{2212}\x{2019}\x{201C}\x{201D}\x{00A9}]//g;
  print "$ARGV:$.: $_" if $l =~ /[^\x00-\x7F]/; close ARGV if eof;' --); then echo "FAIL the non-ASCII check stopped before the last file"; fail=1; fi
if [ -n "$out" ]; then echo "FAIL non-ASCII"; echo "$out" | head -20; fail=1; fi

# tokens/tokens.json is generated from tokens/tokens.css (needs Node); the two must agree.
if ! node scripts/tokens.mjs --check; then echo "FAIL tokens.json is out of date"; fail=1; fi

# Pages and the spec use semantic or component tokens only: no raw color, size or duration, no primitive.
if ! node scripts/layers.mjs; then echo "FAIL token layers"; fail=1; fi

# Every color pair in use meets WCAG 2.2 AA in both themes.
if ! node scripts/contrast.mjs --quiet; then echo "FAIL contrast"; fail=1; fi

# The e-mails are generated from emails/layout.html and emails/emails.json, and hold the tokens' values.
if ! node scripts/emails.mjs --check; then echo "FAIL e-mails"; fail=1; fi

[ $fail -eq 0 ] && echo "check-push: clean"
exit $fail
