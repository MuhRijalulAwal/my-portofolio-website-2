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
```

## Struktur

```
src/
  app/
    layout.tsx      # root layout + Google Fonts (Anton, Manrope, JetBrains Mono)
    page.tsx         # merakit semua section
    globals.css       # design tokens (warna, font, animasi utilitas)
  components/
    Navbar.tsx        # floating navbar
    ScrollProgress.tsx
    Reveal.tsx         # wrapper animasi scroll-linked, dipakai di semua section
    Hero.tsx
    About.tsx
    Work.tsx
    Process.tsx
    Contact.tsx
```

## Yang perlu kamu sesuaikan

- **Email** di `src/components/Contact.tsx` (`hello@rijal.dev`) — ganti dengan email asli kamu.
- Tambahkan foto/gambar proyek asli ke `/public` dan ganti `CardArt` di `Work.tsx` dengan `<Image />` kalau mau pakai screenshot proyek asli.
- Warna aksen ada di `src/app/globals.css` (`--accent: #3d5cff`) kalau mau ganti palet.
- Font di-load lewat tag `<link>` Google Fonts di `layout.tsx` (bukan `next/font`) — kalau nanti mau pakai `next/font/google` juga bisa, tinggal ganti.

## Deploy

Paling gampang lewat [Vercel](https://vercel.com) — push ke GitHub lalu import repo, atau jalankan `vercel` langsung dari folder ini.
