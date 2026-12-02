#!/usr/bin/env bash
# Incision shared files – copies the canonical standards document and shared tools from this repository
# (github.com/jasnos/incision) into sibling checkouts, or checks that their copies are identical.
#
#   tools/standards/sync.sh [--check] [<sibling-dir> …]     default siblings: ../Veilatch ../Veymica
#
# Paths are relative to this repository, so it works on any machine with the repositories cloned side by side.
# It only copies files; review, commit and open a pull request in each sibling afterwards
# (docs/INCISION_ENGINEERING_STANDARDS.md §10).
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
SIBLINGS=(Veilatch Veymica)          # add every new Incision product here (§11)
FILES=(docs/INCISION_ENGINEERING_STANDARDS.md tools/icons/render.swift tools/icons/web_icons.py)

CHECK=0
if [ "${1:-}" = "--check" ]; then CHECK=1; shift; fi
if [ $# -gt 0 ]; then TARGETS=("$@"); else TARGETS=(); for s in "${SIBLINGS[@]}"; do TARGETS+=("$ROOT/../$s"); done; fi

status=0
for target in "${TARGETS[@]}"; do
  if [ ! -d "$target/.git" ]; then echo "– $target: not a checkout, skipped"; continue; fi
  name="$(basename "$(cd "$target" && pwd)")"
  for f in "${FILES[@]}"; do
    if cmp -s "$ROOT/$f" "$target/$f"; then continue; fi
    if [ $CHECK = 1 ]; then echo "✗ $name/$f differs from the canonical copy"; status=1
    else mkdir -p "$target/$(dirname "$f")"; cp "$ROOT/$f" "$target/$f"; echo "→ $name/$f updated"; fi
  done
done
[ $CHECK = 1 ] && [ $status = 0 ] && echo "✓ shared files identical in: ${TARGETS[*]##*/}"
exit $status
