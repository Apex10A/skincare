#!/usr/bin/env bash
# Lint and production build (which also type-checks), side by side. Fails if either fails.
cd "$(dirname "$0")/.." || exit 1
log=$(mktemp)
npx eslint . >"$log" 2>&1 & lint=$!
npx next build; build=$?
wait "$lint"; l=$?
cat "$log"; rm -f "$log"
echo "lint=$l build=$build"
[ "$l" -eq 0 ] && [ "$build" -eq 0 ]
