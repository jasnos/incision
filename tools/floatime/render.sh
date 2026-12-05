#!/usr/bin/env bash
# Renders the FloaTime page images (floatime/assets/*, assets/apps/floatime.png) with FloaTime's own dial code
# and its own time editor view.
#
#   tools/floatime/render.sh [path/to/FloaTime]     default: ../FloaTime (the app repository, checked out side by side)
#
# Check out the tag of the published release first (e.g. git -C ../FloaTime checkout v1.1) so the page shows
# what the download contains. A development-time tool only: the site itself has no dependency on the app
# repository, and the images are committed.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
APP="$(cd "${1:-$ROOT/../FloaTime}" && pwd)"
WORK="$(mktemp -d)"
trap 'rm -rf "$WORK"' EXIT

# One module: FloaTimeKit + the app's palette and dial renderer + this tool's main file.
for f in "$APP"/Sources/FloaTimeKit/*.swift "$APP/Sources/FloaTime/Design.swift" "$APP/Sources/FloaTime/DialRenderer.swift"; do
  sed '/^import FloaTimeKit$/d' "$f" > "$WORK/$(basename "$f")"
done
cp "$ROOT/tools/floatime/render.swift" "$WORK/main.swift"

echo "▸ Compiling with $(git -C "$APP" describe --tags --always 2>/dev/null || echo "$APP")…"
swiftc -O -module-name FloaTimeRender -o "$WORK/render" "$WORK"/*.swift
# The app icon, drawn by the app's own generator.
mkdir -p "$WORK/iconset"
xcrun swift "$APP/Resources/make_icon.swift" "$WORK/iconset" >/dev/null
ICON="$WORK/iconset/icon_512x512@2x.png"
"$WORK/render" "$ROOT/floatime/assets" "$ICON" "$ROOT/assets/apps"

# The time editor (Alarm at a time): the app's own SwiftUI view, so it needs every app source but main.swift.
mkdir -p "$WORK/editor"
for f in "$APP"/Sources/FloaTimeKit/*.swift "$APP"/Sources/FloaTime/*.swift; do
  [ "$(basename "$f")" = main.swift ] && continue
  sed '/^import FloaTimeKit$/d' "$f" > "$WORK/editor/$(basename "$f")"
done
cp "$ROOT/tools/floatime/render-editor.swift" "$WORK/editor/main.swift"
echo "▸ Time editor (FloaTime's EventEditorView)"
swiftc -O -module-name FloaTimeEditorRender -o "$WORK/render-editor" "$WORK"/editor/*.swift
"$WORK/render-editor" "$ROOT/floatime/assets"
