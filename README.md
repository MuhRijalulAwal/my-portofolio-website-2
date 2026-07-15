# Rijal — Portfolio Website

Website portofolio dibangun dengan **Next.js 16 (App Router)**, **React**, **TypeScript**, **Tailwind CSS v4**, dan **Framer Motion**, terinspirasi dari referensi desain yang kamu upload (bold typography, dark theme, blue accent) — disesuaikan dengan identitas kamu sebagai Data & Systems Developer.

## Fitur

- **Floating navbar** — berubah jadi pill melayang dengan blur begitu halaman di-scroll.
- **Scroll-linked animation** — setiap section (`Reveal.tsx`) animasinya terikat langsung ke progress scroll pengguna, bukan cuma trigger sekali saat masuk viewport.
- **Scroll progress bar** — indikator tipis di atas halaman.
- **Parallax hero** — teks besar "BUILD SYSTEMS" bergerak dengan kecepatan berbeda saat scroll.
- **Counter animation** — angka statistik animasi saat masuk viewport.
- **Smooth scroll** native + `prefers-reduced-motion` dihormati.
- Konten section: Hero, About + What I Do + Stats, Selected Work, My Process, Contact.

## Menjalankan secara lokal

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

## Build production

```bash
npm run build
npm run start
``