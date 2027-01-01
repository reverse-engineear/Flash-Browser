#!/bin/bash
# Restore the Flash Browser incremental build cache from GitHub release assets.
# Clone the repo to /home/user/waterfox first:
#   git clone https://github.com/reverse-engineear/Flash-Browser.git /home/user/waterfox
# Then:
#   bash scripts/flash-cache-restore.sh [--build]
# Restores obj-Linux-x86_64 plus ~/.mozbuild, ~/.rustup and ~/.cargo, fixes
# source mtimes so the cached objects count as up to date, and optionally runs
# scripts/flash-ui-rebuild.sh.
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
REPO="reverse-engineear/Flash-Browser"
TAG="${FLASH_CACHE_TAG:-build-cache}"
WORK="${TMPDIR:-/tmp}/flash-cache-restore.$$"
mkdir -p "$WORK"
trap 'rm -rf "$WORK"' EXIT

if [ "$ROOT" != "/home/user/waterfox" ]; then
  echo "NOTE: this cache was built with source at /home/user/waterfox;"
  echo "      cloning there gives the fastest incremental builds."
fi

echo "Resolving cache release assets for $REPO @ $TAG ..."
API="https://api.github.com/repos/$REPO/releases/tags/$TAG"
curl -fsSL "$API" -o "$WORK/release.json"
python3 - "$WORK/release.json" > "$WORK/assets.txt" <<'PY'
import json, sys
d = json.load(open(sys.argv[1]))
for a in sorted(d.get("assets", []), key=lambda x: x["name"]):
    if a["name"].startswith("flash-cache.tar.zst.part-"):
        print(a["name"], a["browser_download_url"])
PY

if [ ! -s "$WORK/assets.txt" ]; then
  echo "No cache assets found on release $TAG" >&2
  exit 1
fi

n=0
while read -r name url; do
  n=$((n + 1))
  echo "Downloading $name ..."
  curl -fL --retry 5 --retry-delay 3 -C - -o "$WORK/$name" "$url"
done < "$WORK/assets.txt"
echo "Downloaded $n cache part(s)."

cat "$WORK"/flash-cache.tar.zst.part-* | zstd -dc | tar -xf - -C "$ROOT"

for d in .mozbuild .rustup .cargo; do
  if [ -d "$ROOT/$d" ]; then
    if [ -e "$HOME/$d" ]; then
      rm -rf "$ROOT/$d"
    else
      mv "$ROOT/$d" "$HOME/$d"
    fi
  fi
done

# Cached objects were built after this timestamp; make source files older so
# only files changed after restoring trigger a rebuild.
find "$ROOT" \( -path "$ROOT/.git" -o -path "$ROOT/obj-Linux-x86_64" \) -prune -o \
  -exec touch -h -d '2027-01-01 00:00:00' {} +

echo "Cache restored. Next: bash scripts/flash-ui-rebuild.sh"

if [ "${1:-}" = "--build" ]; then
  exec bash "$ROOT/scripts/flash-ui-rebuild.sh"
fi
