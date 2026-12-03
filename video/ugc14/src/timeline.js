// Single source of truth for the UGC-14 edit. Times are seconds in the ORIGINAL video
// (Copy of Project Kiyora Patch 14.mp4, 94.88s). The end card is appended after SRC_END.
// Read by overlay.html (visuals) and mix_audio.py (SFX), so keep it plain JSON after "=".
window.TL = {
  "SRC_END": 94.75,
  "END": 98.25,

  "zoom": [
    [0.0, 1.0], [1.9, 1.12], [4.1, 1.0], [6.3, 1.18], [7.6, 1.0],
    [10.88, 1.0], [14.45, 1.18], [15.8, 1.0], [17.55, 1.12], [19.8, 1.0], [21.9, 1.15],
    [23.9, 1.0], [27.2, 1.12], [29.5, 1.0], [32.9, 1.15], [34.75, 1.22], [36.58, 1.0],
    [39.2, 1.1], [42.84, 1.0], [44.75, 1.12], [46.2, 1.2], [49.62, 1.0], [53.9, 1.12],
    [56.42, 1.0], [59.55, 1.1], [60.8, 1.0], [66.3, 1.1], [69.4, 1.0], [71.86, 1.12],
    [74.3, 1.0], [76.82, 1.1], [79.2, 1.0], [83.7, 1.1], [86.6, 1.18], [88.48, 1.0],
    [91.56, 1.12], [93.2, 1.2]
  ],

  "shake": [
    [6.3, 6.9, 14], [14.5, 15.2, 14], [21.95, 22.5, 10], [33.24, 33.8, 16], [35.95, 36.6, 24],
    [43.4, 43.9, 10], [53.9, 54.4, 10], [55.8, 56.25, 10], [86.6, 87.0, 8]
  ],

  "flash": [
    [9.2, "#fff"], [10.85, "#fff"], [15.75, "#fff"], [23.85, "#fff"], [29.45, "#fff"],
    [36.02, "#ff2a2a"], [49.6, "#fff"], [60.8, "#fff"], [76.8, "#fff"], [82.4, "#fff"],
    [91.5, "#fff"], [94.75, "#fff"]
  ],

  "titles": [
    [0.05, 1.85, "y", "DIET ✅"],
    [1.9, 4.05, "w", "EXERCISE<br>PAGI · PETANG · MALAM 🏃‍♀️"],
    [4.1, 5.35, "y", "⏰ BELUM SUBUH!"],
    [6.3, 7.55, "r", "TAPI TAK JADI JUGA?! 😩"],
    [10.9, 14.4, "w", "PERNAH TAK? 🤔"],
    [14.45, 15.7, "r", "DOES NOT WORK ❌"],
    [15.8, 17.5, "y", "DIET ✅"],
    [17.55, 19.75, "w", "EXERCISE ✅✅✅"],
    [19.8, 21.2, "y", "⏰ BELUM SUBUH!"],
    [21.9, 23.5, "r", "TAPI... TAK JADI 😩"],
    [24.9, 27.1, "w", "KONTROL PORTION 🍽️"],
    [27.2, 29.3, "y", "SIKIT JE MAKAN 🤏"],
    [29.5, 32.85, "w", "BELUM PUKUL 12... 🕛"],
    [32.9, 34.7, "y", "OH MY GOD 😫"],
    [34.75, 36.5, "r", "DIET HANCUR 💥"],
    [36.58, 38.7, "y", "PERNAH KAN? 🙋‍♀️"],
    [40.0, 41.8, "w", "WHAT DO YOU DO? 🤷‍♀️"],
    [43.3, 44.7, "r", "FRUST 😤"],
    [44.75, 46.15, "w", "DISAPPOINTED 💔"],
    [46.2, 49.5, "y", "MACAM MANA NAK BUAT NI? 😢"],
    [50.6, 53.85, "g", "CARA PALING MUDAH ✨"],
    [53.9, 54.95, "r", "❌ SUNTIK"],
    [55.1, 56.4, "r", "❌ PIL KURUS"],
    [56.45, 59.5, "r", "❌ SUPPLEMENT<br>MACAM-MACAM"],
    [59.55, 60.8, "g", "MAKAN MACAM BIASA 🍛"],
    [72.0, 74.25, "g", "JAGA PORTION ✅"],
    [74.3, 76.75, "y", "KAWAL SUGAR INTAKE 🍬"],
    [77.4, 79.2, "w", "TAK TERCARI-CARI..."],
    [79.3, 81.9, "y", "<span class='seq' style='--d:0s'>KEK? 🍰</span> <span class='seq' style='--d:.4s'>PASTRY? 🥐</span><br><span class='seq' style='--d:1.3s'>DESSERT? 🍨</span>"],
    [83.7, 86.55, "w", "KURANGKAN FOOD INTAKE 🍽️"],
    [86.6, 88.4, "y", "KURANGKAN GULA 🍭"],
    [89.7, 91.45, "g", "SECARA SEMULA JADI 🌿"],
    [91.8, 93.15, "y", "TRY KIYORA PATCH 👇"],
    [93.2, 94.7, "g", "IT WORKED FOR ME 💯"]
  ],

  "cards": [
    [11.4, 14.4, "img/diet-gagal.jpg", "Diet asyik gagal"],
    [30.1, 34.6, "img/makan-malam.jpg", "Craving waktu malam"],
    [53.95, 55.0, "suntik", ""],
    [66.3, 69.3, "img/tampal.jpg", "Tampal 8 jam sehari"],
    [72.3, 76.6, "img/sains-craving.jpg", "Bantu kawal craving"],
    [77.0, 79.2, "img/mengidam-manis.jpg", "Mengidam manis"],
    [84.0, 87.9, "img/herba.jpg", "Formula herba 🌿"]
  ],

  "timer": [64.75, 68.9],
  "blackText": [7.62, 9.0],
  "sweep": [9.2, 10.8]
};
