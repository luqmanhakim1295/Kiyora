# KIYORA UGC 14 — edit VFX (9:16, 98s)

Sumber: `Copy of Project Kiyora Patch 14.mp4` (Google Drive, 94.9s, talking-head + caption asal).
Suara asal dikekalkan sepenuhnya — **tiada VO AI / ElevenLabs**.

| Fail | Keterangan |
|---|---|
| `out/kiyora-ugc14-vfx.mp4` | Video akhir 1080×1920, 30fps, H.264 + AAC, -14 LUFS |
| `out/thumbnail.jpg` | Thumbnail iklan |
| `src/timeline.js` | Semua masa: zoom, shake, flash, tajuk, kad scene, badge timer, end card |
| `src/overlay.html` | Template VFX (footage asal jadi lapisan bawah, zoom/shake/grade dalam CSS) |
| `src/img/` | Scene B-roll — foto & ilustrasi dari kiyora-official.com |
| `render.js` | Render frame demi frame (Playwright + ffmpeg) |
| `mix_audio.py` | Audio asal + SFX sintesis (pop, whoosh, impact, riser, ding, pad end card) |

## Apa yang ditambah

- **Punch-in zoom** pada setiap frasa + drift perlahan, **shake** pada ayat emosi ("oh my god", "diet hancur", "does not work"), **flash** transisi, colour grade + vignette
- **Tajuk kinetik** di ruang atas kepala (DIET ✅, ❌ SUNTIK, ❌ PIL KURUS, KAWAL SUGAR INTAKE…)
- **Kad scene B-roll** di ruang dada (muka & caption asal tak tertutup): diet gagal, craving waktu malam, larangan suntik, tampal patch, ilustrasi craving, mengidam manis, formula herba
- Teks glitch "ADA CARA LEBIH MUDAH?" pada skrin hitam sebelum shot produk, light sweep + sparkle pada shot produk, badge **8 JAM SEHARI**
- **End card** 3.5s: logo, kotak + patch, 3 manfaat, butang ORDER SEKARANG, URL, penafian "*Hasil berbeza mengikut individu"

Sengaja **tidak** ditambah (polisi Meta): teks dakwaan turun berat, before/after, foto perut/badan, gambar doktor.

## Render semula

```bash
node render.js --src raw.mp4 --stills 12.5,54.3,96.5   # pratonton -> out/still-*.jpg
node render.js --src raw.mp4                           # -> out/video-silent.mp4 (~8 min)
python3 mix_audio.py --src raw.mp4                     # -> out/audio-mix.wav
ffmpeg -i out/video-silent.mp4 -i out/audio-mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -movflags +faststart out/kiyora-ugc14-vfx.mp4
```
