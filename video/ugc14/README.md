# KIYORA UGC 14 — edit VFX (9:16, 98s + 30s)

Sumber: `Copy of Project Kiyora Patch 14.mp4` (Google Drive, 94.9s, talking-head + caption asal).
Suara asal dikekalkan sepenuhnya — **tiada VO AI / ElevenLabs**.

| Fail | Keterangan |
|---|---|
| `out/kiyora-ugc14-vfx.mp4` | Video akhir 1080×1920, 30fps, H.264 + AAC, -14 LUFS |
| `out/kiyora-ugc14-vfx-30s.mp4` | Versi 30s (jump-cut 10 klip + end card 3.35s) |
| `out/thumbnail.jpg`, `out/thumbnail-30s.jpg` | Thumbnail iklan |
| `cut30.py` | Potong & sambung footage untuk versi 30s → `raw30.mkv` (senarai klip di dalam fail) |
| `src/timeline30.js` | Timeline VFX versi 30s (masa ikut `raw30.mkv`) |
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

## Versi 30s

Hook (diet + exercise tapi tak jadi) → shot produk → cara paling mudah: ❌ suntik ❌ pil kurus, makan macam biasa → tampal je + 8 jam sehari → tak tercari kek/pastry/dessert → "try KIYORA, it worked for me" → end card.
"Cara paling selamat" sengaja dibuang (dakwaan keselamatan).

```bash
python3 cut30.py --src raw.mp4
node render.js --src raw30.mkv --tl timeline30.js --out video30-silent.mp4
python3 mix_audio.py --src raw30.mkv --tl timeline30.js --out audio30-mix.wav
ffmpeg -i out/video30-silent.mp4 -i out/audio30-mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -movflags +faststart out/kiyora-ugc14-vfx-30s.mp4
```

## Render semula (98s)

```bash
node render.js --src raw.mp4 --stills 12.5,54.3,96.5   # pratonton -> out/still-*.jpg
node render.js --src raw.mp4                           # -> out/video-silent.mp4 (~8 min)
python3 mix_audio.py --src raw.mp4                     # -> out/audio-mix.wav
ffmpeg -i out/video-silent.mp4 -i out/audio-mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -movflags +faststart out/kiyora-ugc14-vfx.mp4
```
