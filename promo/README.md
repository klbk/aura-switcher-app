# Promo video (12.5 s, 1080×1920)

`video.html?t=<seconds>` draws one frame of the animation; `encode.swift` turns PNG frames into an H.264 MP4 (AVFoundation, no ffmpeg).

```sh
mkdir -p /tmp/v/frames && cp video.html ../icon.svg /tmp/v/
for i in $(seq 0 374); do "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless --hide-scrollbars \
  --force-device-scale-factor=1 --window-size=1080,1920 --screenshot=/tmp/v/frames/$(printf %04d $i).png \
  "file:///tmp/v/video.html?t=$(echo "scale=4;$i/30"|bc)&l=uk"; done
swiftc -O encode.swift -o /tmp/v/enc && /tmp/v/enc /tmp/v/frames aura-promo-uk.mp4 30 && rm -rf /tmp/v
```
For the English version use `&l=en` and name the output `aura-promo-en.mp4`.

The MP4 needs an audio track (even silent): without one Telegram turns it into a GIF and Instagram rejects it. Mux a silent WAV in with AVMutableComposition + AVAssetExportSession (preset HighestQuality, .mp4).

## TikTok clips (10–11 s, 1080×1920, uk)
`tiktok.html?v=<1|2|3>&t=<seconds>` — same pipeline as above (v1 `ghbdsn`→«привіт», v2 double ⇧ on a paragraph, v3 word-by-word). The wrong-layout text is generated from the Ukrainian text by the key map in the file. Lengths: v1 10 s, v2 10 s, v3 11 s.

## Clips kit (`clips/`)
A page (`chat.html`, `quiz.html` — 1080×1920; `race.html` — 1080×1350) defines `DUR`, `EVENTS` (sounds by time) and `draw(t)`; the shared look and the key maps are in `kit.css` / `kit.js`. One command renders it with sound (macOS, Node 22+, Chrome, no ffmpeg):
```sh
cd clips && node render.mjs chat.html out.mp4            # node render.mjs race.html out.mp4 1080 1350
node render.mjs chat.html frame.png 1080 1920 3.5        # one frame, 3.5 s
```
`pictures.html?p=<name>` — still pictures, shot with headless Chrome. Show only words the engine really fixes.
