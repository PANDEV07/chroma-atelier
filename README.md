# Chroma Atelier — Personal Color Analysis Studio

Website **Personal Color Analysis 12-Season** menggunakan metode **Selfie Wajah** dan **Foto Full Body** untuk menemukan:
- **Makeup Looks yang Cocok** (peta warna 4-pan eyeshadow, foundation, blush, eyeliner, lip, highlighter, & tutorial langkah demi langkah)
- **Rekomendasi Produk Make Up Sesuai Jenis Kulit** (Berminyak, Kering, Kombinasi, Sensitif, Normal — brand lokal & internasional lengkap dengan shade swatch & estimasi harga IDR)
- **Rekomendasi Outfit & Audit Foto Full Body** (analisis palet pakaian terdeteksi, Outfit Harmony Score, saran Color Swap, dan rekomendasi outfit head-to-toe berdasarkan occasion & proporsi tubuh)
- **Virtual Color Draping Studio** (bandingkan warna Best Colors vs Hindari langsung di dekat foto selfie)

## Tech Stack
- **Framework:** Next.js 15 (App Router, TypeScript)
- **UI Architecture:** Terinspirasi dari [UI Stacks](https://uistacks.dev/) (Tailwind CSS v4 + Framer Motion animated agent trace, segmented pills, interactive colorimetry chart, & commerce cards)
- **Database:** [SQLite 3](https://github.com/sqlite/sqlite) (`sql.js` WASM engine + relasional `data/chroma-studio.sqlite`)
- **Color Vision Engine:** Client-side Canvas CIELAB (`L* a* b*`), ITA° Individual Typology Angle, YCbCr skin segmentation, dan K-Means color quantization untuk audit Full Body
- **Deployment:** Vercel

## Menjalankan Secara Lokal

```bash
npm install
npm run db:seed
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).
