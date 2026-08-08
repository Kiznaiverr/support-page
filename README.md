# Kiznavierr — Support Page

Halaman support sederhana dengan QRIS. Dibuat dengan [Astro](https://astro.build), static site — tinggal deploy di [Vercel](https://vercel.com).

## Cara Menjalankan di Lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:4321`.

## Build

```bash
npm run build      # hasil di folder dist/
npm run preview    # preview hasil build
```

## Cara Ganti Konten

| File                                   | Isi                    |
| -------------------------------------- | ---------------------- |
| `src/components/About.astro`           | Link & username sosmed |
| `src/components/DonationSection.astro` | Copy section donasi    |
| `src/components/Faq.astro`             | Pertanyaan FAQ         |
| `public/qr.png`                        | Ganti dengan QRIS kamu |

## Deploy ke Vercel

1. Push project ini ke GitHub.
2. Di [vercel.com](https://vercel.com), klik **Add New → Project**.
3. Import repo, pilih framework **Astro** (Vercel auto-detect).
4. Klik **Deploy**. Selesai.

Atau pakai CLI:

```bash
npm i -g vercel
vercel
```

## Struktur

```
src/
├── components/   # Header, Hero, About, DonationSection, Faq, Footer
├── layouts/      # Layout.astro
├── pages/        # index.astro
└── styles/       # global.css
public/           # qr.png
```
