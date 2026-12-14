# My-Portofolio

Portofolio Muhammad Rizqi Bintang Ramadhan — fullstack developer. Dibangun dengan HTML, CSS, dan JavaScript (Material 3 Expressive via package `material`), di-bundle oleh Vite.

## Menjalankan

```bash
npm install
npm run dev
```

Dev server berjalan di `http://localhost:5173/My-Portofolio/`.

## Build

```bash
npm run build
npm run preview
```

Hasil build ada di `dist/`.

## Deploy

`vite.config.js` memakai `base: "/My-Portofolio/"` karena situs disajikan sebagai GitHub Pages project page. Jika dipindah ke custom domain atau root domain (mis. Netlify/Vercel), ubah `base` menjadi `"/"`.

## Struktur

- `index.html` — markup halaman, splash screen, ikon sprite, meta/SEO.
- `css/styles.css` — design token Material 3, komponen, shape ekspresif, responsif.
- `js/main.js` — tema, drawer, carousel, salin email, snackbar, splash.
- `assets/` — favicon dan aset statis.
- `vite.config.js` — konfigurasi Vite.

## Catatan

- Tema disimpan di `localStorage` dengan key `portfolio-theme`; tanpa pilihan tersimpan, tema mengikuti `prefers-color-scheme`.
- Animasi dimatikan otomatis saat `prefers-reduced-motion: reduce`.
- URL LinkedIn dan gambar OG 1200×630 masih perlu dilengkapi sebelum publikasi.
