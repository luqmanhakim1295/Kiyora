# Patch 17 — Edit VFX untuk KIYORA SG (56.5s, 9:16)

Sumber: `Project Kiyora Patch 17.mp4` (Google Drive, 65.5s). Audio asal dikekalkan (tiada AI voice).

- **Potongan:** buang hook berulang (src 17.55–26.30s) → 56.5s. Segmen: 0–8.70, 8.72–17.55, 26.30–65.30.
- **VFX (`fx.html`):** punch-in zoom + shake + flash/light-leak pada cut, sticker pop-up, kad B-roll
  (diet gagal / makan favourite food / makan sebab bosan), stamp "BAHAYA!", checklist, end card CTA, progress bar.
- **SFX (`make_sfx.py`):** whoosh, pop, ding, boom sintesis — dicampur dengan audio asal, -14 LUFS.

```bash
node render.js base.mov fx-silent.mp4          # base.mov = video asal yang sudah dipotong (lihat ffmpeg di atas)
python3 make_sfx.py sfx.wav 56.53
```

Meta: ad `120258480708110771` "KIYORA - Patch17 VFX (video 56s)" dalam campaign *27/11 - SG Kiyora*, dicipta PAUSED.
