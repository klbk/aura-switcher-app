#!/bin/zsh
# AURA live tests: synthetic typing into a fresh Terminal window (closed by id), refuses to run on a locked screen.
#   run.sh all [results dir]   — article + mixed switching + edge cases; prints ONE summary line per test,
#                                details go to <dir>/<test>/report.txt (default dir: $TMPDIR/aura-live)
#   run.sh <swift> <dir> <typer args…>   — one test; the arg TOK becomes <dir>/tokens.tsv, the window's text <dir>/out.txt
# Don't touch the keyboard/mouse while it runs (~3 min for all). Uses engine.swift of this repo.
K=${0:A:h}; REPO=${K:h:h}
if [[ $1 == all ]]; then
  R=${2:-$TMPDIR/aura-live}; rm -rf $R
  one() { # name analyzer swift args…
    local n=$1 an=$2 sw=$3; shift 3; local d=$R/$n
    $K/run.sh $K/$sw $d "$@" > $d.log 2>&1 || { echo "$n: stopped — $(tail -1 $d.log)"; return; }
    python3 $K/$an ${=AN_ARGS//@/$d/} > $d/report.txt; echo "$n: $(head -1 $d/report.txt)"
  }
  mkdir -p $R
  AN_ARGS="$K/article.txt @out.txt @tokens.tsv" one article analyze.py typer.swift $K/article.txt TOK 60 0.3 1
  AN_ARGS="@tokens.tsv @out.txt" one switching switching-analyze.py switching.swift $REPO TOK 7 60 90 mixed
  AN_ARGS="@tokens.tsv @out.txt" one edge edge-analyze.py edge.swift $REPO TOK 7 40 90
  echo "details: $R/<test>/report.txt"; exit
fi
swiftf=$1 R=$2; shift 2
ioreg -n Root -d1 | grep -q '"CGSSessionScreenIsLocked"=Yes' && { echo "screen locked"; exit 1; }
mkdir -p $R/src && cp $swiftf $R/src/main.swift
(cd $REPO && swiftc -O -swift-version 5 engine.swift $R/src/main.swift -o $R/typer 2>&1 | grep error:) && exit 1
# macOS 27: an ad-hoc (linker) signed binary doesn't get Terminal's Accessibility, its key events are dropped — sign it
codesign -f -s "AURA Switcher" $R/typer 2>/dev/null
args=("${@/TOK/$R/tokens.tsv}")
W=$(osascript -e "tell application \"Terminal\"
  set t to do script \"clear; cat > $R/out.txt; exit\"
  repeat with w in windows
    try
      if selected tab of w is t then
        set index of w to 1
        activate
        return id of w
      end if
    end try
  end repeat
end tell")
[[ -n $W ]] || { echo "no test window"; exit 1; }
front() { osascript -e "tell application \"Terminal\" to set index of window id $W to 1" -e 'tell application "Terminal" to activate'; sleep 1.5
  [[ $(osascript -e 'tell application "Terminal" to get id of front window') == $W ]]; }
front || front || { echo "test window not in front — stop"; pkill -x cat; sleep 0.5; osascript -e "tell application \"Terminal\" to close (window id $W)"; exit 1; }
st=$(date +%s); AURA_TEST_WIN=$W $R/typer "${args[@]}"; rc=$?; echo "typer exit $rc, $(( $(date +%s) - st )) s"; sleep 1.5
pkill -x cat; sleep 0.5; osascript -e "tell application \"Terminal\" to close (window id $W)" 2>/dev/null
rm -rf $R/src $R/typer; exit $rc
