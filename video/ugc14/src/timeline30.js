// 30s cut-down. Times are seconds in raw30.mkv (built by cut30.py), NOT the original video.
// Edit list (out <- src): 0-3.90 <- 0-3.90 | 3.90-6.02 <- 5.42-7.54 | 6.02-7.90 <- 8.90-10.78 (product)
// | 7.90-9.65 <- 50.54-52.29 | 9.65-12.30 <- 53.67-56.32 | 12.30-13.30 <- 59.51-60.51
// | 13.30-18.72 <- 60.77-66.19 | 18.72-23.43 <- 77.19-81.90 | 23.43-26.65 <- 91.53-94.75
window.TL = {
  "SRC_END": 26.65,
  "END": 30.0,

  "zoom": [
    [0.0, 1.0], [1.9, 1.12], [3.9, 1.0], [4.82, 1.18], [6.02, 1.0],
    [7.9, 1.0], [9.65, 1.12], [10.96, 1.18], [12.3, 1.0], [13.3, 1.0],
    [18.72, 1.1], [20.5, 1.0], [23.43, 1.12], [25.08, 1.2]
  ],

  "shake": [
    [4.82, 5.4, 14], [10.3, 10.8, 10], [11.8, 12.25, 10]
  ],

  "flash": [
    [6.02, "#fff"], [7.9, "#fff"], [13.3, "#fff"], [18.72, "#fff"], [23.43, "#fff"], [26.65, "#fff"]
  ],

  "titles": [
    [0.05, 1.85, "y", "DIET ✅"],
    [1.9, 3.85, "w", "EXERCISE<br>PAGI · PETANG · MALAM 🏃‍♀️"],
    [3.9, 4.78, "w", "EXERCISE LAGI 💦"],
    [4.82, 6.0, "r", "TAPI TAK JADI JUGA?! 😩"],
    [8.0, 9.6, "g", "CARA PALING MUDAH ✨"],
    [9.9, 10.92, "r", "❌ SUNTIK"],
    [10.96, 12.25, "r", "❌ PIL KURUS"],
    [12.32, 13.28, "g", "MAKAN MACAM BIASA 🍛"],
    [18.95, 20.75, "w", "TAK TERCARI-CARI..."],
    [20.83, 23.35, "y", "<span class='seq' style='--d:0s'>KEK? 🍰</span> <span class='seq' style='--d:.4s'>PASTRY? 🥐</span><br><span class='seq' style='--d:1.3s'>DESSERT? 🍨</span>"],
    [23.6, 25.0, "y", "TRY KIYORA PATCH 👇"],
    [25.08, 26.6, "g", "IT WORKED FOR ME 💯"]
  ],

  "cards": [
    [9.92, 10.92, "suntik", ""],
    [18.9, 20.7, "img/mengidam-manis.jpg", "Mengidam manis"]
  ],

  "timer": [17.25, 18.7],
  "riser": [4.9, 6.0],
  "sweep": [6.3, 7.9]
};
