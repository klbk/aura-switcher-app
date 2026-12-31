# Before a release

One commit, frozen: any new commit in code starts the list again. ✅ / ⚠️ with the app and what was on screen.
Never in the user's own windows: a new document, a test page, a separate browser profile. After the test every key is up
(Ctrl, Shift, W…), the clipboard, layouts and the installed AURA are as they were.

## Automatic
- [ ] CI `test` is green on the commit: mac, windows, linux.
- [ ] `tests/run.sh -v` on the Mac: OK.
- [ ] Mac live: `tests/live-mac/run.sh all`, `tests/live-hotkey.sh`, `tests/live-apps.sh`.

## By hand (or a script), Mac and Windows
Layouts en + uk + ru. Windows: Notepad (Win11), Chrome, Edge, Word, VS Code. Mac: TextEdit, Chrome, VS Code, Safari.

| # | Do | Expect |
|---|---|---|
| 1 | `ghbdsn` + space | `привіт ` and the UK layout |
| 2 | 1, then ⇧⇧ | the word goes on to the next layout, nothing extra before it |
| 3 | uk + en, apostrophe option on: `vzcj` + space, then ⇧⇧ | `мʼясо `, then `vzcj ` — no leftover `м` (skip on Windows without a Ukrainian dictionary) |
| 4 | select `Ghbdsn, Лумшт! Pfdnhf ьууештп` + ⇧⇧ | `Привіт, Kevin! Завтра meeting`; caret after it, not selected |
| 5 | 4, then ⇧⇧ again | the original text and the original layout |
| 6 | 4 five times in a row | works every time, not only the first |
| 7 | select 3 lines + ⇧⇧ in a field where Enter sends (a chat, a test page) | all lines converted, nothing sent |
| 8 | select ~500 characters + ⇧⇧ | done in about a second, no letter lost |
| 9 | 7 and 8 with text, then an image on the clipboard | the clipboard is the same after; Win+V has no converted text |
| 10 | type on after ⇧⇧ on a selection: at once, after 0.6 s, after 2 s | the letters come after the converted text, in order |
| 11 | nothing selected + ⇧⇧ | only the layout changes |
| 12 | password field: a word + ⇧⇧ | the word is untouched |
| 13 | terminal with a running command + ⇧⇧ | the command goes on, only the layout changes |
| 14 | NumLock on, then Caps Lock on (`GHBDSN` → `ПРИВІТ`), then off again: 4 and 1 | the same result, the case as expected |
| 15 | sleep/wake, lock/unlock, then 1 | works |
| 16 | Mac: «Secure Keyboard Entry» on in Terminal, wait 6 s, open the menu; then off | the icon as when paused, the menu says protected input is on; then as usual |
| 17 | not the Store version: Settings → the weekly update check on, with an older build and no `updateCheckedAt` (Mac) / `updateChecked` (Windows) saved | in 10 minutes at most the dot and «AURA Switcher … is out» in the menu, no window; off by default |
| 18 | Store version: menu → Rate | the Store's rating window; no weekly check in Settings |

## The release files
- [ ] Update from the previous version by the menu: new version, settings kept, permissions kept (Mac), 1 works.
- [ ] A second check says it is the latest version.
- [ ] The downloaded files open; the site shows the new version.
