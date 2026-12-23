import math, random, struct, sys, wave
R = 44100
random.seed(7)

def mk(d): return [0.0] * int(d * R)
def add(buf, t, snd, g=1.0):
    i = int(t * R)
    for k, v in enumerate(snd):
        if i + k >= len(buf): break
        buf[i + k] += v * g

def click(heavy=False):
    n = int((0.035 if heavy else 0.022) * R); out = []
    f = 1500 if heavy else 2300
    for k in range(n):
        e = math.exp(-k / (n * 0.22))
        out.append(e * (0.55 * (random.random() * 2 - 1) + 0.45 * math.sin(2 * math.pi * f * k / R)))
    return out

def ding():
    n = int(0.9 * R); out = []
    for k in range(n):
        t = k / R; e = math.exp(-t * 5.5)
        out.append(e * (0.6 * math.sin(2 * math.pi * 1318.5 * t) + 0.35 * math.sin(2 * math.pi * 1975.5 * t) + 0.2 * math.sin(2 * math.pi * 2637 * t)))
    return out

def kick():
    n = int(0.25 * R); out = []; ph = 0
    for k in range(n):
        t = k / R; f = 45 + 95 * math.exp(-t * 28); ph += 2 * math.pi * f / R
        out.append(math.exp(-t * 11) * math.sin(ph))
    return out

def hat():
    n = int(0.05 * R); prev = 0; out = []
    for k in range(n):
        x = random.random() * 2 - 1; hp = x - prev; prev = x
        out.append(hp * math.exp(-k / (n * 0.25)))
    return out

def tone(f, d, g=1.0, attack=0.01):
    n = int(d * R); out = []
    for k in range(n):
        t = k / R; e = min(1, t / attack) * math.exp(-t * 2.2)
        out.append(g * e * (math.sin(2 * math.pi * f * t) + 0.3 * math.sin(4 * math.pi * f * t)))
    return out

def whoosh(d=0.5):
    n = int(d * R); out = []; lp = 0
    for k in range(n):
        t = k / n; a = 0.02 + 0.5 * t
        lp += a * ((random.random() * 2 - 1) - lp)
        out.append(lp * math.sin(math.pi * t) * 2.2)
    return out

def chord(f0, d):
    n = int(d * R); out = []
    for k in range(n):
        t = k / R; e = min(1, t / 0.02) * math.exp(-t * 1.6)
        out.append(e * sum(math.sin(2 * math.pi * f0 * r * t) for r in (1, 1.25, 1.5, 2)) / 4)
    return out

def music(buf, total, start=0.0):
    bpm = 100; beat = 60 / bpm
    bass = [110.0, 87.31, 130.81, 98.0]   # A2 F2 C3 G2
    pads = [(220, 261.6, 329.6), (174.6, 220, 261.6), (261.6, 329.6, 392), (196, 246.9, 293.7)]
    K, H = kick(), hat()
    t = start; n = 0
    while t < total:
        bar = (n // 4) % 4
        if n % 4 in (0, 2): add(buf, t, K, 0.55)
        add(buf, t + beat / 2, H, 0.16)
        if n % 4 == 0:
            add(buf, t, tone(bass[bar], beat * 3.8, 0.35, 0.02), 1)
            for f in pads[bar]: add(buf, t, tone(f * 2, beat * 3.9, 0.07, 0.15), 1)
        if n % 2 == 1: add(buf, t, tone(bass[bar] * 4, beat * 0.5, 0.06), 1)
        t += beat; n += 1

def finish(buf, path):
    pk = max(abs(x) for x in buf) or 1
    g = 0.88 / pk
    w = wave.open(path, "wb"); w.setnchannels(1); w.setsampwidth(2); w.setframerate(R)
    w.writeframes(b"".join(struct.pack("<h", int(max(-1, min(1, x * g)) * 32767)) for x in buf)); w.close()

# audio.py <events.json> <out.wav>: the page's EVENTS ([[time, sound], ...]) over a quiet beat; everything is synthesized
import json
def slide(f0, f1, d, g=1.0):
    n = int(d * R); out = []; ph = 0
    for k in range(n):
        t = k / n; ph += 2 * math.pi * (f0 + (f1 - f0) * t) / R; out.append(g * math.sin(ph) * math.sin(math.pi * t))
    return out
SND = {"key": (click, .45), "space": (lambda: click(True), .7), "shift": (lambda: click(True), .9), "back": (click, .3),
       "ding": (ding, .55), "tick": (lambda: tone(880, .08, .5, .002), .35), "pop": (lambda: slide(420, 880, .11), .5),
       "wrong": (lambda: slide(240, 130, .35), .55), "whoosh": (whoosh, .5), "chord": (lambda: chord(220, 2.5), .45)}
j = json.load(open(sys.argv[1])); buf = mk(j["dur"]); music(buf, j["dur"])
for t, s in j["ev"]: add(buf, t, SND[s][0](), SND[s][1] * (.85 + .3 * random.random()))
f = int(.35 * R)
for k in range(f): buf[-1 - k] *= k / f
finish(buf, sys.argv[2])
