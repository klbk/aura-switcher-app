#!/bin/zsh
# AURA focus-change live test: first words after a new tab / new window / switching tabs or windows (Terminal, `cat`).
#   focus.sh [results dir] [visits=24] [seed=7]   — don't touch the keyboard/mouse (~3 min); prints ONE summary line, details in <dir>/report.txt
K=${0:A:h}; REPO=${K:h:h}; R=${1:-$TMPDIR/aura-focus}; N=${2:-24}; SEED=${3:-7}
ioreg -n Root -d1 | grep -q '"CGSSessionScreenIsLocked"=Yes' && { echo "screen locked"; exit 1; }
rm -rf $R; mkdir -p $R/src && cp $K/focus.swift $R/src/main.swift
(cd $REPO && swiftc -O -swift-version 5 engine.swift $R/src/main.swift -o $R/typer 2>&1 | grep error:) && exit 1
codesign -f -s "AURA Switcher" $R/typer 2>/dev/null
$R/typer $REPO $R $SEED $N 90; rc=$?
sleep 1.5; pkill -x cat; sleep 0.5
for w in $(cat $R/wins.txt 2>/dev/null); do osascript -e "tell application \"Terminal\" to close (window id $w)" 2>/dev/null; done
[[ $rc == 0 ]] || { echo "typer exit $rc"; exit $rc; }
python3 $K/focus-analyze.py $R/tokens.tsv > $R/report.txt; head -1 $R/report.txt
rm -rf $R/src $R/typer
