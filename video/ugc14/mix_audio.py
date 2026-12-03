"""Mix the original UGC audio with synthesized SFX (no external services).

    python3 mix_audio.py --src raw.mp4   -> out/audio-mix.wav (98.25s, 48 kHz stereo)
    python3 mix_audio.py --src raw30.mkv --tl timeline30.js --out audio30-mix.wav

SFX are placed from src/timeline.js: pop on each title, whoosh on each scene card,
impact on big shakes, riser into the product reveal, ding + soft pad on the end card.
"""
import argparse, json, re, subprocess
from pathlib import Path
import numpy as np

SR = 48000
ROOT = Path(__file__).parent
rng = np.random.default_rng(7)

def tl(name):
    txt = (ROOT / "src" / name).read_text()
    return json.loads(re.sub(r"^[\s\S]*?window\.TL = ", "", txt).rstrip().rstrip(";"))

def env(n, a, r):  # attack/release exponential envelope
    t = np.arange(n) / SR
    return np.minimum(1, t / max(a, 1e-4)) * np.exp(-t / r)

def bandnoise(n, lo, hi):
    spec = np.fft.rfft(rng.standard_normal(n))
    f = np.fft.rfftfreq(n, 1 / SR)
    spec[(f < lo) | (f > hi)] = 0
    x = np.fft.irfft(spec, n)
    return x / (np.abs(x).max() + 1e-9)

def pop():
    n = int(.12 * SR); t = np.arange(n) / SR
    f = 1100 * np.exp(-t * 18) + 380
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, .002, .035)

def whoosh():
    n = int(.5 * SR); t = np.arange(n) / SR
    x = np.zeros(n)
    for k, (lo, hi) in enumerate([(300, 900), (700, 2000), (1500, 4500), (3000, 8000)]):
        seg = bandnoise(n, lo, hi)
        w = np.exp(-((t - (.12 + k * .07)) / .09) ** 2)
        x += seg * w
    return x / np.abs(x).max()

def impact():
    n = int(.8 * SR); t = np.arange(n) / SR
    boom = np.sin(2 * np.pi * (70 * np.exp(-t * 3) + 38) * t) * env(n, .002, .22)
    hit = bandnoise(n, 80, 3000) * env(n, .001, .03)
    x = boom + .5 * hit
    return x / np.abs(x).max()

def riser(d=1.5):
    n = int(d * SR); t = np.arange(n) / SR
    f = 200 * (12 ** (t / d))
    tone = np.sin(2 * np.pi * np.cumsum(f) / SR) * .35
    x = (bandnoise(n, 2000, 9000) * .6 + tone) * (t / d) ** 2
    return x / np.abs(x).max()

def ding():
    n = int(1.8 * SR); t = np.arange(n) / SR
    x = sum(a * np.sin(2 * np.pi * 1046.5 * m * t) * np.exp(-t * dcy) for m, a, dcy in [(1, 1, 2.2), (2.76, .45, 4), (5.4, .25, 7), (.5, .3, 1.8)])
    return x * env(n, .002, 10) / np.abs(x).max()

def pad(d):
    n = int(d * SR); t = np.arange(n) / SR
    x = np.zeros(n)
    for f in [261.63, 329.63, 392.0, 523.25, 659.25]:
        for det in (-.6, .6):
            x += np.sin(2 * np.pi * (f + det) * t + rng.uniform(0, 6.28))
    x *= np.minimum(1, t / .25) * np.minimum(1, (d - t) / 1.2).clip(0)
    return x / np.abs(x).max()

def place(buf, clip, t, gain_db, pan=0.0):
    i = int(t * SR); clip = clip[: max(0, len(buf) - i)]
    g = 10 ** (gain_db / 20)
    buf[i:i + len(clip), 0] += clip * g * (1 - max(pan, 0))
    buf[i:i + len(clip), 1] += clip * g * (1 + min(pan, 0))

def main():
    ap = argparse.ArgumentParser(); ap.add_argument("--src", default=str(ROOT / "raw.mp4"))
    ap.add_argument("--tl", default="timeline.js"); ap.add_argument("--out", default="audio-mix.wav"); a = ap.parse_args()
    T = tl(a.tl); total = int(T["END"] * SR)
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", a.src, "-vn", "-ac", "2", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    vo = np.frombuffer(raw, np.float32).reshape(-1, 2).copy()
    cut = int(T["SRC_END"] * SR)
    vo = vo[:cut]; vo[-int(.08 * SR):] *= np.linspace(1, 0, int(.08 * SR))[:, None]
    mix = np.zeros((total, 2), np.float32); mix[:len(vo)] = vo

    sfx = np.zeros_like(mix)
    P, Wh, Im = pop(), whoosh(), impact()
    for i, (t0, *_rest) in enumerate(T["titles"]):
        place(sfx, P, t0, -21, pan=(-.25 if i % 2 else .25))
    for t0, *_ in T["cards"]:
        place(sfx, Wh, t0 - .08, -20)
    for t0, _t1, amp in T["shake"]:
        if amp >= 14: place(sfx, Im, t0, -15)
    if T.get("blackText"): place(sfx, riser(1.5), T["blackText"][0] + .05, -20)
    if T.get("riser"): place(sfx, riser(T["riser"][1] - T["riser"][0]), T["riser"][0], -20)
    if T.get("sweep"): place(sfx, Im, T["sweep"][0], -13)
    place(sfx, Wh, T["SRC_END"] - .12, -17)
    place(sfx, ding(), T["SRC_END"] + .8, -17)
    place(sfx, pad(T["END"] - T["SRC_END"]), T["SRC_END"], -24)

    out = mix + sfx
    out /= max(1.0, np.abs(out).max() / .98)
    out_dir = ROOT / "out"; out_dir.mkdir(exist_ok=True)
    tmp = out_dir / "audio-raw.f32"; tmp.write_bytes(out.astype(np.float32).tobytes())
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", str(tmp),
                    "-af", "loudnorm=I=-14:TP=-1.5:LRA=11", "-ar", str(SR), str(out_dir / a.out)], check=True)
    tmp.unlink()
    print("wrote", out_dir / a.out)

if __name__ == "__main__":
    main()
