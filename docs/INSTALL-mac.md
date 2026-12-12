# AURA Switcher — Mac quick start

> 🇺🇦 Made in Ukraine. Українською — [INSTALL-mac.uk.md](INSTALL-mac.uk.md)

Requires macOS 13 or later (Apple Silicon or Intel).

1. **Unzip** `AURA-Switcher-mac.zip` (double-click).
2. **Drag AURA** into Applications.
3. **Open AURA.** If macOS says the developer can't be verified, click "Done", then open System Settings → Privacy & Security → "Open Anyway" at the bottom.
   If macOS says the app is "damaged", run in Terminal: `xattr -cr "/Applications/AURA Switcher.app"` and open it again.
4. **Grant access** (two permissions): System Settings → Privacy & Security → **Accessibility** → enable AURA; then **Input Monitoring** → enable AURA. After the second, macOS offers to restart AURA — click "Restart" (or quit AURA and open it again).
   Updating from an older version: Accessibility is already granted, only Input Monitoring is new (once).
5. **Done.** The language code (EN, УК, РУ…) appears in the menu bar. While it shows `⚠︎`, access isn't granted yet (step 4).
   Settings → Indicator: letters, flag or the AURA icon (Russian is a plain white flag). Own pictures: put `en.png`, `uk.png`… into `~/Library/Application Support/AURA Switcher/icons`.

**Check:** in the English layout type `ghbdsn` and Space — it becomes "привіт". Select a word and press ⇧ twice — it's converted to another layout.

**Quit:** menu bar icon → "Quit". AURA starts at login automatically (can be turned off in the menu).

**Like it?** Support development: https://donatello.to/aura-switcher ☕ — or "Support AURA Switcher ☕" in the app menu.

Full docs — [README.md](../README.md).
