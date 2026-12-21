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

files=$(git ls-files -co --exclude-standard | grep -v '\.png$\|\.jpg$\|\.woff2\?$')

scan() { # label, grep args...
  local label=$1; shift
  local out
  out=$( { git diff --cached -U0 | grep -nE "$@"; echo "$files" | xargs -r -d '\n' grep -nHE "$@" -- 2>/dev/null; } )
  if [ -n "$out" ]; then echo "FAIL $label"; echo "$out" | head -20; fail=1; fi
}
scan "home path" "$U|$H|$W"
scan "blocked name" -i "$P"
out=$( { git diff --cached -U0; echo "$files" | xargs -r -d '\n' cat -- 2>/dev/null; } | grep -oE "$EMAIL" | grep -v '^noreply@anthropic\.com$' | sort -u)
if [ -n "$out" ]; then echo "FAIL email"; echo "$out"; fail=1; fi

# Non-ASCII: allow only typographic punctuation and the copyright sign.
out=$(echo "$files" | xargs -r -d '\n' perl -CSD -ne '
  my $l = $_; $l =~ s/[\x{2014}\x{2190}-\x{21FF}\x{00D7}\x{2212}\x{2019}\x{201C}\x{201D}\x{00A9}]//g;
  print "$ARGV:$.: $_" if $l =~ /[^\x00-\x7F]/; close ARGV if eof;' -- 2>/dev/null)
if [ -n "$out" ]; then echo "FAIL non-ASCII"; echo "$out" | head -20; fail=1; fi

# tokens/tokens.json is generated from tokens/tokens.css (needs Node); the two must agree.
if ! node scripts/tokens.mjs --check; then echo "FAIL tokens.json is out of date"; fail=1; fi

[ $fail -eq 0 ] && echo "check-push: clean"
exit $fail
