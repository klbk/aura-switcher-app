#!/bin/bash
# Builds and runs the Windows auto-correction test (tests/windows.cpp). Needs Windows (CI: windows-latest) and Zig.
#   tests/run-windows.sh            — run, compare with tests/baseline-windows.txt
#   tests/run-windows.sh --update   — accept the current results as the new baseline
#   tests/run-windows.sh -v         — print every result line
set -e
cd "$(dirname "$0")/.."
mkdir -p build
(cd windows && zig c++ -target x86_64-windows-gnu -O2 -std=c++17 -municode \
  ../tests/windows.cpp aura.rc -o ../build/aura-test.exe \
  -lole32 -loleaut32 -lwinmm -luser32 -lshell32 -lgdi32 -ladvapi32 -lwinhttp -lbcrypt -lcomctl32 -static)
ROOT="$(pwd -W 2>/dev/null || pwd)"
mkdir -p build/icons
build/aura-test.exe "$ROOT" --icons build/icons   # tray icon at all tray sizes: build/icons/*.bmp (CI uploads them)
build/aura-test.exe "$ROOT" --admin
build/aura-test.exe "$ROOT" "$@"
