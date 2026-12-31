#!/bin/zsh
# Live check of the correction key (double ⇧) in real Mac apps, built so that it NEVER touches a window of the user's:
#  · TextEdit — one new document; its window id is remembered, read and closed by id only (and only while it is still untitled);
#  · Chrome   — a separate copy with a temporary profile (--user-data-dir), found and stopped by its own pid; the user's Chrome is untouched;
#  · VS Code  — the same: a separate copy with temporary user-data/extensions dirs, stopped by its own pid;
#  · Safari   — has no separate profile, so it is NOT driven here: check it by hand (the test page is written to the printed path).
# Only a new empty document / a local test page; nothing is sent or saved. Before and after, the windows of the apps are listed and compared.
# AURA must be running, enabled, key Shift; layouts ABC, Ukrainian-PC, RussianWin. Keys go to the front app only if it is the test copy.
#   tests/live-apps.sh [TextEdit] [Chrome] [Code]      (default: all three). Don't touch the Mac while it runs.
cd "$(dirname "$0")/.."
mkdir -p build; T=$(mktemp -d /tmp/aura-apps.XXXXXX)
swiftc -O -swift-version 5 tests/live-apps.swift -o $T/post || exit 1
cat > $T/page.html <<'H'
<!doctype html><meta charset=utf-8><title>T:|P:</title>
<textarea id=t autofocus></textarea><input id=p type=password>
<script>let sent=0; t.onkeydown=e=>{ if(e.key=='Enter') sent++ };   // Enter in a chat sends the message
if(location.hash) t.value=decodeURIComponent(location.hash.slice(1));
function u(){document.title='T:'+t.value.replace(/\n/g,'⏎')+(sent?' ENTER×'+sent:'')+'|P:'+p.value}t.oninput=p.oninput=u;u();t.focus()</script>
H
echo "(Safari: open file://$T/page.html by hand in a NEW window, click the first field, then type ghbdsn and press ⇧⇧; Tab for the password field)" >&2
START=$(defaults read com.chernov.aura hotkey 2>/dev/null)
SKIP0=$(defaults read com.chernov.aura skipFirstAfterSwitch 2>/dev/null)
APOS0=$(defaults read com.chernov.aura ukApostrophe 2>/dev/null)
defaults write com.chernov.aura ukApostrophe -int 1
defaults write com.chernov.aura skipFirstAfterSwitch -int 0   # the option keeps the first word after a manual switch; this test needs it off (restored at the end)
aura_ok() { pgrep -x "AURA Switcher" >/dev/null && [[ "$(defaults read com.chernov.aura hotkey 2>/dev/null || echo shift)" == shift ]] && [[ "$(defaults read com.chernov.aura enabled 2>/dev/null || echo 1)" != 0 ]]; }
windows() { # names of the windows of the user's apps, one line per window — before and after must be the same
  for a in TextEdit "Google Chrome" Safari "Visual Studio Code" "Code"; do
    pgrep -x "$a" >/dev/null || continue
    osascript -e "tell application \"System Events\" to tell process \"$a\" to get name of every window" 2>/dev/null | tr ',' '\n' | sed "s/^ */$a: /"
  done | sort; }
windows > $T/before.txt
echo "| app | case | expected | got | |"; echo "|---|---|---|---|---|"
row() { [[ "$(python3 -c 'import sys; f=lambda x: x.lower().rstrip(); print(f(sys.argv[1])==f(sys.argv[2]))' "$3" "$4")" == True ]] && ok="✅" || ok="⚠️"; echo "| $1 | $2 | $3 | $4 | $ok |"; }   # case and trailing spaces don't matter (TextEdit capitalizes the first word)
exp() { case $1 in TextEdit) echo "привіт$2";; Code) echo "(not readable)";; *) echo "T:привіт$2|P:";; esac; }
frontpid() { osascript -e 'tell application "System Events" to get unix id of first process whose frontmost is true'; }
TEWAS=0; pgrep -x TextEdit >/dev/null && TEWAS=1
APPPID=""; WID=""; BID=""
open_te() { open -ja TextEdit; sleep 2; WID=$(osascript -e 'tell application "TextEdit"' -e 'activate' -e 'make new document' -e 'return id of front window' -e 'end tell'); BID=com.apple.TextEdit; APPPID=$(pgrep -nx TextEdit); sleep 2; }
open_chrome() { open -na "Google Chrome" --args --user-data-dir=$T/chrome --no-first-run --no-default-browser-check --new-window "file://$T/page.html"; sleep 5
  APPPID=$(pgrep -f -- "--user-data-dir=$T/chrome" | sort -n | head -1); BID=com.google.Chrome; }
open_code() { open -na "Visual Studio Code" --args --user-data-dir=$T/code --extensions-dir=$T/ext --new-window; sleep 6
  APPPID=$(pgrep -f -- "--user-data-dir=$T/code" | sort -n | head -1); BID=com.microsoft.VSCode
  [[ -n $APPPID ]] && osascript -e "tell application \"System Events\" to set frontmost of (first process whose unix id is $APPPID) to true" >/dev/null && sleep 1 \
    && osascript -e 'tell application "System Events" to keystroke "n" using command down' >/dev/null; sleep 2; }
text() { # current text of the test document / page (never reads anything else)
  case $1 in
    TextEdit) sleep 0.5   # no key here: after any key double ⇧ no longer takes the converted selection back
              osascript -e "tell application \"TextEdit\" to get text of document of window id $WID" ;;
    # a plain window: after a layout change macOS shows a small nameless one over it for a moment, and the test read "" there
    Chrome) osascript -e "tell application \"System Events\" to get name of (first window of (first process whose unix id is $APPPID) whose subrole is \"AXStandardWindow\")" | sed 's/ - Google Chrome.*//;s/ — .*//' ;;
    *) echo "(not readable)" ;;
  esac; }
MIXED=$'Ghbdsn, Лумшт!\nPfdnhf ьууештп' MIXEDOK=$'Привіт, Kevin!\nЗавтра meeting'
show() { case $1 in TextEdit) echo "$2";; Code) echo "(not readable)";; *) echo "T:${2//$'\n'/⏎}|P:";; esac; }   # how text() reports it
put() { # puts text into the test document / a new tab of the test page (not through the clipboard)
  case $1 in
    TextEdit) osascript -e 'on run a' -e 'tell application "TextEdit" to set text of document of window id (item 1 of a as integer) to item 2 of a' -e 'end run' $WID "$2" >/dev/null ;;
    Chrome) open -na "Google Chrome" --args --user-data-dir=$T/chrome "file://$T/page.html#$(python3 -c 'import sys,urllib.parse as u; print(u.quote(sys.argv[1]))' "$2")"; sleep 3 ;;
  esac; }
post() { $T/post $BID "$1" $APPPID 2>&1 | tail -1; }
close_app() {
  case $1 in
    TextEdit) # only our window, only while it is untitled
              n=$(osascript -e "tell application \"TextEdit\" to get name of window id $WID" 2>/dev/null)
              if [[ "$n" == (Untitled*|Без*) ]]; then osascript -e "tell application \"TextEdit\" to close window id $WID saving no" >/dev/null 2>&1
              else echo "(TextEdit: window $WID is not untitled any more — left open)" >&2; fi
              [[ $TEWAS == 0 ]] && pkill -x TextEdit ;;   # TextEdit was not running before: it only holds our test window (a quit can be refused by a pending dialog)
    Chrome|Code) [[ -n $APPPID ]] || return 0   # the test copy only: its main process first — killing its helpers with it makes VS Code show «The window terminated unexpectedly»
                 kill $APPPID 2>/dev/null
                 for i in {1..40}; do kill -0 $APPPID 2>/dev/null || break; sleep 0.25; done
                 pkill -f -- "--user-data-dir=$T/${1:l}" ;;   # what is left of it (its own profile dir in the command line)
  esac; }
(( $# )) || set -- TextEdit Chrome Code   # the default must be three words, not one
for app in "$@"; do
  aura_ok || { echo "| $app | — | — | SKIPPED: AURA is not running / not enabled / key is not Shift | ⚠️ |"; continue; }
  case $app in TextEdit) open_te;; Chrome) open_chrome;; Code) open_code;; *) echo "| $app | — | — | not driven here (check by hand) | ⚠️ |"; continue;; esac
  [[ -n $APPPID ]] || { echo "| $app | — | — | SKIPPED: test copy did not start | ⚠️ |"; continue; }
  [[ "$(frontpid)" == "$APPPID" ]] || { echo "| $app | — | — | SKIPPED: the test copy is not in front | ⚠️ |"; close_app $app; continue; }
  if [[ $app == Chrome ]]; then t0=$(text Chrome); [[ "$t0" == T:* ]] || { echo "| $app | — | — | SKIPPED: front window is not the test page ($t0) | ⚠️ |"; close_app $app; continue; }; fi
  row $app "empty field, double ⇧" UK "$(post empty | sed 's/Ukrainian-PC/UK/')"
  post space >/dev/null; row $app "«ghbdsn» + space (auto-correction), text" "$(exp $app " ")" "$(text $app)"
  post clear >/dev/null
  post word >/dev/null; row $app "«ghbdsn» + double ⇧, text" "$(exp $app)" "$(text $app)"
  post clear >/dev/null
  post select >/dev/null; row $app "«ghbdsn», select all, double ⇧, text" "$(exp $app)" "$(text $app)"
  post clear >/dev/null
  # the Ukrainian apostrophe option, then double ⇧: the whole word goes, no «м» of it stays (uk + ru + en: «мясо» is the Russian word)
  # Chrome: a fresh tab each time — after ⌘A, Delete it doesn't say the field is empty, and AURA leaves the first word alone
  put $app ""
  post apos >/dev/null; row $app "Ukrainian «мясо» + space, apostrophe option on" "$(show $app "мʼясо ")" "$(text $app)"
  post clear >/dev/null
  put $app ""
  post aposds >/dev/null; row $app "…the same + double ⇧" "$(show $app "мясо ")" "$(text $app)"
  post clear >/dev/null
  # a selection in several layouts and lines: every word on its own, no Enter pressed; again — the original
  put $app "$MIXED"
  post all >/dev/null; row $app "mixed selection of 2 lines + double ⇧" "$(show $app "$MIXEDOK")" "$(text $app)"
  post again >/dev/null; row $app "…double ⇧ again: the original" "$(show $app "$MIXED")" "$(text $app)"
  post clear >/dev/null
  if [[ $app == Chrome ]]; then
    post tab >/dev/null; post word >/dev/null; row $app "password field: «ghbdsn» + double ⇧, value" "T:|P:ghbdsn" "$(text $app)"
    row $app "password field: layout" "UK (switches)" "$(post clear | sed 's/Ukrainian-PC/UK (switches)/')"
    post addr >/dev/null; row $app "address bar: layout after double ⇧" "UK" "$(post empty | sed 's/Ukrainian-PC/UK/')"
  fi
  close_app $app; sleep 2
done
defaults write com.chernov.aura hotkey "${START:-shift}"
defaults write com.chernov.aura skipFirstAfterSwitch -int "${SKIP0:-0}"
defaults write com.chernov.aura ukApostrophe -int "${APOS0:-0}"
sleep 1; windows > $T/after.txt
if diff -q $T/before.txt $T/after.txt >/dev/null; then echo "windows of the user's apps before/after: unchanged ✅"
else echo "WINDOWS DIFFER ⚠️:"; diff $T/before.txt $T/after.txt; fi
rm -rf $T
