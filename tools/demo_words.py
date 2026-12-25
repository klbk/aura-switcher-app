#!/usr/bin/env python3
"""Builds site/demo-words.txt: the word lists of the «try it» field on the site (site/demo.js).

The app asks the system spell checker; a web page cannot, so the demo carries its own lists. One line per
language (en, uk): sorted words, each written as <letters shared with the previous word, 0-9><the rest>.
Data: FrequencyWords by Hermit Dave (CC BY-SA 4.0), same source as tools/langmodel.py.
Usage: python3 tools/demo_words.py <dir with en_50k.txt and uk_50k.txt>"""
import re, sys
from pathlib import Path

LISTS = (("en", "[a-z']+", 30000), ("uk", "[абвгґдеєжзиіїйклмнопрстуфхцчшщьюя'-]+", 40000))

def front(words):
    prev, out = "", []
    for w in sorted(words):
        n = 0
        while n < min(len(w), len(prev), 9) and w[n] == prev[n]: n += 1
        out.append(f"{n}{w[n:]}"); prev = w
    return "".join(out)

lines = []
for code, letters, top in LISTS:
    words = []
    for line in open(f"{sys.argv[1]}/{code}_50k.txt", encoding="utf-8"):
        w = line.split()[0].replace("’", "'")
        if len(w) > 2 and re.fullmatch(letters, w): words.append(w)   # two-letter words: a fixed list in demo.js
    lines.append(front(set(words[:top])))
out = Path(__file__).resolve().parent.parent / "site" / "demo-words.txt"
out.write_text("\n".join(lines) + "\n", encoding="utf-8")
print(out, out.stat().st_size, "bytes")
