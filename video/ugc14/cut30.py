"""Assemble the 30s cut-down from the raw footage.

    python3 cut30.py --src raw.mp4   -> raw30.mp4 (jump-cut base footage, ~26.6s) + prints the edit list

Each cut point is snapped to the quietest 20 ms within +-0.15 s so no syllable is clipped.
Times in SEGMENTS are seconds in the original 94.9s video (see src/timeline.js for the words).
"""
import argparse, subprocess
from pathlib import Path
import numpy as np

ROOT = Path(__file__).parent
SR = 16000
SEGMENTS = [
    (0.00, 3.95, "Diet sudah, exercise pagi petang malam,"),
    (5.32, 7.45, "you dah exercise lagi tapi tak jadi juga."),
    (8.90, 10.78, "[shot produk, tiada ucapan]", False),
    (50.58, 52.15, "Cara paling mudah untuk you all,"),
    (53.55, 56.32, "you all tak payah suntik, you tak payah ambil pil kurus,"),
    (59.52, 60.50, "you makan macam biasa."),
    (60.75, 64.62, "Tapi you pakai je patch KIYORA ni pada lengan you."),
    (64.68, 66.15, "8 jam saja sehari."),
    (77.30, 81.95, "Kadang-kadang kita tak tercari-cari nak makan kek ke pastry ke dessert."),
    (91.45, 94.75, "So please try KIYORA patch because it worked for me."),
]

def main():
    ap = argparse.ArgumentParser(); ap.add_argument("--src", default=str(ROOT / "raw.mp4")); a = ap.parse_args()
    pcm = subprocess.run(["ffmpeg", "-v", "error", "-i", a.src, "-vn", "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"],
                         capture_output=True, check=True).stdout
    x = np.frombuffer(pcm, np.float32)
    win = int(.02 * SR)

    def snap(t, lo_bound=0.0):
        if t <= 0.01: return 0.0
        best, bt = 1e9, t
        for c in np.arange(t - .15, t + .151, .01):
            if c < lo_bound: continue
            i = int(c * SR); e = float(np.mean(x[max(0, i - win // 2): i + win // 2] ** 2))
            if e < best: best, bt = e, c
        return round(float(bt), 3)

    segs, out_t = [], 0.0
    for s, e, txt, *opt in SEGMENTS:
        s2, e2 = (snap(s), min(snap(e), 94.75)) if not opt or opt[0] else (s, e)
        segs.append((s2, e2))
        print(f"out {out_t:6.2f}-{out_t + e2 - s2:6.2f}  src {s2:6.2f}-{e2:6.2f}  {txt}")
        out_t += e2 - s2
    print(f"total {out_t:.2f}s")

    tmp = ROOT / "seg30"; tmp.mkdir(exist_ok=True)
    lst = []
    for k, (s, e) in enumerate(segs):
        d = e - s; f = tmp / f"s{k}.mkv"
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{s:.3f}", "-i", a.src, "-t", f"{d:.3f}",
                        "-af", f"afade=t=in:d=0.012,afade=t=out:st={d - 0.015:.3f}:d=0.015", "-r", "30",
                        "-c:v", "libx264", "-preset", "fast", "-crf", "14", "-pix_fmt", "yuv420p",
                        "-c:a", "pcm_s16le", "-ar", "48000", "-ac", "2", str(f)], check=True)
        lst.append(f"file '{f}'")
    (tmp / "list.txt").write_text("\n".join(lst) + "\n")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", str(tmp / "list.txt"),
                    "-c", "copy", str(ROOT / "raw30.mkv")], check=True)
    for f in tmp.iterdir(): f.unlink()
    tmp.rmdir()
    print("wrote", ROOT / "raw30.mkv")

if __name__ == "__main__":
    main()
