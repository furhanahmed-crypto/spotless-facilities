#!/bin/bash
# Stop hook: lint, typecheck and the 120-line rule (docs/RULES.md).
# Exit 2 sends the problems back to Claude to fix. Exit 0 lets it stop.

MAX_LINES=120
export PATH="$HOME/.bun/bin:$PATH"

# Already retrying after a failed check: let Claude stop.
if grep -qE '"stop_hook_active": *true'; then exit 0; fi

cd "${CLAUDE_PROJECT_DIR:-.}" || exit 0
if [ ! -d node_modules ]; then
  echo "Checks skipped: run 'bun install' first." >&2
  exit 0
fi

problems=""

while IFS= read -r file; do
  [ -f "$file" ] || continue
  lines=$(wc -l <"$file" | tr -d ' ')
  if [ "$lines" -gt "$MAX_LINES" ]; then
    problems+="$file has $lines lines (limit $MAX_LINES). Split it by responsibility."$'\n'
  fi
done < <(git ls-files --cached --others --exclude-standard |
  grep -E '\.(ts|tsx|mjs)$' | grep -v '^components/ui/')

if ! output=$(bun run lint 2>&1); then
  problems+="Lint failed:"$'\n'"$(tail -n 40 <<<"$output")"$'\n'
fi
if ! output=$(bun run typecheck 2>&1); then
  problems+="Typecheck failed:"$'\n'"$(tail -n 30 <<<"$output")"$'\n'
fi

[ -z "$problems" ] && exit 0
printf 'Fix these before finishing:\n%s' "$problems" >&2
exit 2
