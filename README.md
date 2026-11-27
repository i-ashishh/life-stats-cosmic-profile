# ⏳ Life Stats & Cosmic Profile (v3.0.0)

A mobile-first personal time-and-identity dashboard that combines exact life-journey counters, a live birthday countdown, a milestone timeline, 12-sign Zodiac astrology, and shareable PNG/text exports—running 100% locally in your browser.

## ✨ Features

- **Live Time & Age Counters**: Exact age (`Y / M / D`), weeks lived, days lived, hours lived, moon cycles, estimated heartbeats, and live ticking seconds.
- **Live Birthday Countdown**: Real-time `DD : HH : MM : SS` timer to your next birthday and upcoming age.
- **Life Timeline**: Visual milestone tracker (Birth, 1,000th Day, 5,000th Day, 10,000th Day, Next Milestone, Next Birthday).
- **Astrology & Cosmic Affinities**: Sun sign, ruling planet, element, modality, birth-time aura, elemental balance bars, Spirit Bird, Signature Color swatch, Flower, Gemstone, Chinese Zodiac, and Compatibility Matcher (`💫 Match`).
- **Shareable Exports**: Download a crisp **PNG Profile Card**, export a **`.txt` Summary**, or **Copy Card** to clipboard.
- **Safe Local History**: Saved profiles rendered with safe `textContent` DOM nodes (zero `innerHTML` user-input interpolation) and individual delete controls.

## 🚀 Run & Deploy

- **Local**: Open `index.html` in any browser or run `python3 -m http.server 8000`.
- **GitHub Pages**: Push to GitHub → **Settings → Pages → Deploy from branch (`main` / `/root`)**.

## ⚠️ Limitations

- Astrology readings and estimated heartbeats (`72 bpm` average) are entertainment/inspirational estimates rather than medical or astronomical ephemeris calculations.
- All data is stored in browser `localStorage` on your current device.
