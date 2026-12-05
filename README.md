# 🌾 Fasal Doctor — AI Crop Health Checker for Bihar

> **PromptWars x Quad Patna — AgriTech Bihar | Crop-cycle stage: GROWING (pests & disease) | Solo build, 5 Dec 2026**

Fasal Doctor lets a farmer in Bihar photograph a sick crop on a basic smartphone and get an instant AI diagnosis — what pest or disease it is, how severe it is, and exactly how to treat it, with both low-cost organic and chemical options. When there is no internet, a built-in offline disease guide still works.

## 🎯 Why this wins (the business case in 30 seconds)

- **The pain is massive and real.** The FAO estimates plant pests and diseases destroy 20–40% of global crop production every year. Bihar's crores of farming households are overwhelmingly smallholders with no access to a plant-health expert. Every wrong or late diagnosis costs a family real income.
- **The alternative today is guessing.** A farmer shows a damaged leaf at the pesticide shop and buys whatever is suggested — often the wrong product, or an expensive one where a cheap organic fix would do.
- **Fasal Doctor fits the farmer's reality, not the other way round.** Basic phone, patchy network, tight budget: the app is ~100 KB, works offline, and is free to use. No new hardware, no subscription, no behaviour change beyond taking a photo.
- **It scales without touching a farm.** A web app + free AI API means near-zero marginal cost per farmer. Distribution can ride existing channels: agri-input dealers, KVKs, FPOs, government extension programs, and agri brands looking for farmer engagement.
- **Every diagnosis makes the moat deeper.** Real-world pest/disease sightings mapped to crop, season and district become a dataset no generic AI demo has — the foundation for outbreak alerts and region-specific advisory.
- **Revenue paths exist without charging farmers:** lead generation for agri-input brands, white-label advisory for seed/pesticide companies and FPOs, government and NGO programs, and (later) premium agronomist consults.

---

## 📌 For the evaluator (30-second summary)

| Judging criterion from the brief | How Fasal Doctor answers it |
| --- | --- |
| **Pick one stage, go deep** | Growing → pest & disease detection. Deep: diagnosis + severity + organic treatment + chemical treatment (real products, doses per litre) + prevention + offline reference guide |
| **Basic smartphones** | ~100 KB total, zero frameworks, zero build step, system fonts, instant load on old Android phones; installable PWA |
| **Patchy internet** | Offline-first: service worker caches the whole app after one visit; the disease guide (15 entries, 9 Bihar crops) works with **zero** connectivity; photos are compressed on-device to ~100 KB before upload so even 2G can send them |
| **Build in English** | UI, dataset, code comments and docs are 100% English |
| **Real farmers, not just a demo** | Treatments name products actually sold in rural Indian markets with practical doses; crops chosen are Bihar's major ones (rice, wheat, maize, potato, tomato, brinjal, mustard, onion, chilli) |
| **AI-powered** | Google Gemini 2.5 Flash (vision) analyzes the photo; structured JSON output; automatic model fallback chain |
| **Cost to farmer** | Free — Gemini free-tier key, stored only on the farmer's own phone |
| **Beyond the basics** | Read-aloud diagnosis (on-device TTS, offline) for low-literacy farmers; spray-tank dose calculator with safety guidance — both fully offline, zero extra weight |

## 🧩 The problem

Every season, a farmer in Bihar makes hundreds of decisions with incomplete information. The FAO estimates pests and disease destroy 20–40% of global crop production each year, and the damage is worst when the problem is identified late or wrongly. A plant-health expert is hours away; a wrong guess at the pesticide shop costs real money.

## 💡 The solution

1. **Snap** — photograph the affected crop (camera or gallery).
2. **Diagnose** — Gemini vision returns structured JSON: crop, issue name, type (pest / disease / nutrient / healthy), severity, confidence %, symptoms seen.
3. **Treat** — simple-English treatment plan: low-cost organic options **and** chemical options with doses per litre, plus prevention for next season and an urgency note.
4. **Works offline** — the Guide tab's 15 curated entries (symptoms → organic → chemical → prevention) need no internet at all. History of past checkups is saved on-device.
5. **Speaks the diagnosis aloud** — one tap and the phone reads the full diagnosis and treatment in clear spoken English (on-device text-to-speech, works offline), so low-literacy farmers are not locked out.
6. **Spray tank calculator** — enter tank size and the dose per litre from the treatment, get the exact amount to mix, with safe-mixing and safe-spraying guidance. No more over- or under-dosing.

## 🚀 Live demo

**https://sultancodesss.github.io/faster-doctor-/**

Try it in 60 seconds:
1. Open the link → **Settings** → paste a free Gemini API key from [aistudio.google.com/apikey](https://aistudio.google.com/apikey) → Save.
2. **Diagnose** → photograph any leaf (or use a disease photo from the web) → **Analyze crop**.
3. Turn off your internet and reopen the app — the **Guide** tab still works completely.

## 🛠 Tech stack

- Vanilla HTML/CSS/JS single-page app — no dependencies, no build step
- PWA: `manifest.json` + cache-first service worker (`sw.js`)
- Google Gemini 2.5 Flash vision via REST (`generateContent`, `responseMimeType: application/json`), with automatic fallback to `gemini-2.5-flash-lite` → `gemini-flash-latest`
- On-device image downscale (canvas) before upload
- `localStorage` for API key and diagnosis history — nothing leaves the device except the photo sent to the AI API
- SEO: semantic HTML, Open Graph/Twitter meta, JSON-LD `SoftwareApplication` structured data, `robots.txt`, `sitemap.xml`
- Hosting: GitHub Pages (any static host works)

## 📁 Project structure

```
index.html          app shell + SEO meta + structured data (Diagnose / Guide / History / Settings)
styles.css          light mobile-first styles, dark-mode aware
app.js              all app logic (camera, Gemini call, offline guide, history)
data.js             offline disease & pest guide: 15 entries across 9 Bihar crops
sw.js               cache-first service worker (offline support)
manifest.json       PWA manifest
robots.txt          crawler rules
sitemap.xml         sitemap for the deployed page
icon-192.png        PWA icons
icon-512.png
app-screenshot.png  screenshot used in README and link previews
```

## ▶️ Run locally

```bash
npx serve .        # or: python3 -m http.server 8000
```

Open `http://localhost:8000` (a server is needed for the service worker).

## 🔭 Roadmap

- Hindi / Bhojpuri / Maithili voice output of diagnoses
- Diagnosis delivered by SMS where there is no data connection at all
- Crowdsourced outbreak map: which pest is spreading in which block
- On-device TFLite model so photo analysis itself needs no internet

## ⚖️ Honest limitations

- Photo analysis needs connectivity (mitigated by the offline guide); AI advice should be confirmed with the local agriculture officer (KVK) for large-scale spraying.
- Diagnosis quality depends on photo clarity; the app says so when a photo is unclear instead of guessing.

---

*Built solo in 3 hours for PromptWars x Quad Patna, 5 Dec 2026, by Md Sultan Ansari.*
