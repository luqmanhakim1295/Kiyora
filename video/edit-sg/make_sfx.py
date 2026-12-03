"""Synthesises the SFX track (whoosh / pop / ding / boom) aligned to fx.html cues.

    python3 make_sfx.py out.wav 56.53 [cues.json]   # cues.json: {"whoosh":[..],"pop":[..],"ding":[..],"boom":[..]}
"""
import sys, wave
import numpy as np

SR = 48000
rng = np.random.default_rng(3)


def whoosh(d=0.45):
    n = int(SR * d); t = np.linspace(0, 1, n)
    x = rng.standard_normal(n)
    # sweep a simple one-pole low-pass cutoff up then down
    cut = 0.02 + 0.5 * np.sin(np.pi * t) ** 2
    y = np.zeros(n); acc = 0.0
    for i in range(n):
        acc += cut[i] * (x[i] - acc); y[i] = acc
    return y * np.sin(np.pi * t) ** 1.5 * 1.6


def pop(f=900, d=0.12):
    t = np.arange(int(SR * d)) / SR
    return np.sin(2 * np.pi * (f + 1400 * np.exp(-t * 40)) * t) * np.exp(-t * 35) * 0.6


def ding(f=1568, d=0.6):
    t = np.arange(int(SR * d)) / SR
    return (np.sin(2 * np.pi * f * t) + 0.4 * np.sin(2 * np.pi * 2 * f * t)) * np.exp(-t * 7) * 0.35


def boom(d=0.9):
    t = np.arange(int(SR * d)) / SR
    return np.sin(2 * np.pi * (40 + 120 * np.exp(-t * 12)) * t) * np.exp(-t * 4) * 1.0 + rng.standard_normal(len(t)) * np.exp(-t * 30) * 0.3


CUES = [
    (whoosh, [8.62, 17.45, 15.42, 21.19, 26.57, 51.30]),
    (pop, [0.15, 1.9, 4.3, 12.9, 15.62, 21.4, 23.63, 26.75, 34.1, 39.29, 48.0, 51.75, 53.95]),
    (ding, [41.47, 43.69, 45.53]),
    (boom, [30.55]),
]

out, dur = sys.argv[1], float(sys.argv[2])
if len(sys.argv) > 3:
    import json
    FN = {'whoosh': whoosh, 'pop': pop, 'ding': ding, 'boom': boom}
    CUES = [(FN[k], v) for k, v in json.load(open(sys.argv[3])).items()]
mix = np.zeros(int(SR * dur) + SR)
for fn, times in CUES:
    for t0 in times:
        s = fn(); i = int(t0 * SR); mix[i:i + len(s)] += s
mix = np.clip(mix[: int(SR * dur)] * 0.5, -1, 1)
with wave.open(out, 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((mix * 32767).astype(np.int16).tobytes())
