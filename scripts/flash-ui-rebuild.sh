#!/bin/bash
# Incremental Flash Browser rebuild for UI/theme/icon/JS/CSS changes.
# Reuses the local objdir and sccache cache; relinks libxul with --threads=1
# when the 8 GB box OOMs the default parallel link, then packages.
set -uo pipefail

ROOT="${FLASH_SRC:-/home/user/waterfox}"
OBJDIR="${FLASH_OBJDIR:-$ROOT/obj-Linux-x86_64}"
export PATH="$HOME/.cargo/bin:$PATH"
cd "$ROOT" || exit 1

LOG=/tmp/opencode/flash-build.log
EXITF=/tmp/opencode/.flash-build-exit
mkdir -p /tmp/opencode

run_build() {
  MOZ_MAKE_FLAGS="-j1" CARGO_BUILD_JOBS=1 ./mach build > "$LOG" 2>&1
  echo $? > "$EXITF"
}

run_build
rc=$(cat "$EXITF")

if [ "$rc" != "0" ] && grep -q 'linker command failed' "$LOG"; then
  echo "libxul link failed (likely OOM); relinking with -Wl,--threads=1 ..."
  python3 - <<PY
import subprocess
out = subprocess.run(
    ['make', '-n', '-j1'],
    cwd='$OBJDIR/toolkit/library/build',
    capture_output=True, text=True,
).stdout
cmd = None
for line in out.splitlines():
    if '/clang++' in line and 'libxul_so.list' in line:
        cmd = line
        break
if not cmd:
    raise SystemExit('no linker command found via make -n')
cmd = cmd.replace(
    '/home/user/.mozbuild/sccache/sccache /home/user/.mozbuild/clang/bin/clang++',
    '/home/user/.mozbuild/clang/bin/clang++ -Wl,--threads=1',
    1,
)
open('/tmp/opencode/flash-relink.sh', 'w').write('#!/bin/bash\nset -e\n' + cmd + '\n')
PY
  chmod +x /tmp/opencode/flash-relink.sh
  /home/user/.mozbuild/sccache/sccache --stop-server >/dev/null 2>&1
  sync
  echo 3 | sudo tee /proc/sys/vm/drop_caches >/dev/null 2>&1
  (cd "$OBJDIR/toolkit/library/build" && /tmp/opencode/flash-relink.sh) > /tmp/opencode/flash-relink.out 2>&1
  rel=$?
  if [ "$rel" != "0" ]; then
    echo "relink failed (exit $rel)"
    tail -5 /tmp/opencode/flash-relink.out
    exit 1
  fi
  run_build
  rc=$(cat "$EXITF")
fi

if [ "$rc" != "0" ]; then
  echo "build failed (exit $rc)"
  grep -n ' E ' "$LOG" | tail -10
  exit "$rc"
fi

# Keep the unstripped libxul from filling the 40 GB disk; packaging strips anyway.
/home/user/.mozbuild/clang/bin/llvm-strip --strip-unneeded "$OBJDIR/dist/bin/libxul.so" 2>/dev/null || true
rm -f "$OBJDIR"/dist/bin/libxul.so.tmp* 2>/dev/null || true
rm -rf "$OBJDIR/dist/flash"
MOZ_MAKE_FLAGS="-j1" ./mach package > /tmp/opencode/flash-package.log 2>&1
prc=$?
if [ "$prc" != "0" ]; then
  echo "package failed (exit $prc)"
  grep -n ' E \|Error\|No space' /tmp/opencode/flash-package.log | tail -10
  exit "$prc"
fi

echo "OK: $(ls -la "$OBJDIR"/dist/flash-153.9.0esr.en-US.linux-x86_64.tar.xz | awk '{print $5, $9}')"
"$OBJDIR/dist/bin/flash" --version
