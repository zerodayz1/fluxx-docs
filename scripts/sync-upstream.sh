#!/usr/bin/env bash
# Brings Silo's documentation changes into a branch that is ready to review.
#
#   scripts/sync-upstream.sh <siloserver.org checkout> [ref]
#
# 1. Re-imports the pages onto branch `upstream` (nothing else is ever put there).
# 2. If main lacks any of it, makes `sync/upstream` = main + upstream and builds it.
# Prints result=none | ready | broken | conflict. Never touches main and never pushes.
set -euo pipefail
src=$(realpath "$1"); ref=${2:-HEAD}
cd "$(git rev-parse --show-toplevel)"
root=$PWD; tmp=$(mktemp -d)
trap 'git worktree remove --force "$tmp/up" 2>/dev/null || true; git worktree remove --force "$tmp/sync" 2>/dev/null || true; rm -rf "$tmp"' EXIT
say() { echo "result=$1"; if [ -n "${GITHUB_OUTPUT:-}" ]; then echo "result=$1" >>"$GITHUB_OUTPUT"; fi; }

git worktree add -q "$tmp/up" upstream
node scripts/import-upstream.mjs "$src" --ref "$ref" --out "$tmp/up"
git -C "$tmp/up" add -A src
# The recorded commit alone is no reason for a pull request: only page changes are.
if git -C "$tmp/up" diff --cached --quiet -- src/content; then
  git -C "$tmp/up" reset -q --hard
else
  git -C "$tmp/up" commit -q -m "Silo docs $(git -C "$src" log -1 --format='%h (%cs)' "$ref")"
fi

if git merge-base --is-ancestor upstream main; then say none; exit 0; fi

git worktree add -q -B sync/upstream "$tmp/sync" main
if ! git -C "$tmp/sync" merge -q --no-ff -m "Merge Silo docs updates" upstream; then
  git -C "$tmp/sync" diff --name-only --diff-filter=U | sed 's/^/conflict: /'
  git -C "$tmp/sync" merge --abort
  say conflict; exit 0
fi
cd "$tmp/sync"
if npm ci --ignore-scripts --no-fund --no-audit >/dev/null && npm run build; then say ready; else say broken; fi
cd "$root"
