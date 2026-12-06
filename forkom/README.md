# Forkom Informatika — Portal Ekosistem

Portal ekosistem dan manajemen arsip Forum Komunikasi Informatika: direktori anggota, publikasi CMS,
agenda acara, dan repositori ilmiah.

![React](https://img.shields.io/badge/React-18-0B1020?style=flat-square&logo=react&logoColor=00A3FF)
![Vite](https://img.shields.io/badge/Vite-6-0B1020?style=flat-square&logo=vite&logoColor=00A3FF)
![Tailwind](https://img.shields.io/badge/Tailwind-3-0B1020?style=flat-square&logo=tailwindcss&logoColor=00A3FF)
![License](https://img.shields.io/badge/license-MIT-0B1020?style=flat-square)

## Fitur

- **Masuk liquid glass** — kartu kaca di atas dua orb ambient, animasi Lottie simpul jaringan, anotasi
  Rough Notation, pemilih peran Mahasiswa / Pengurus CMS.
- **Ikhtisar** — empat kartu KPI dengan hover glow, grafik pertumbuhan 12 bulan, log aktivitas.
- **Publikasi CMS** — tabel draf, tinjauan, dan terbit dengan badge status.
- **Direktori anggota** — tabel data dengan avatar, divisi, angkatan, status.
- **Agenda** — keterisian kursi dengan bilah gradasi.
- **Repositori & pengaturan** — arsip berkas dan preferensi notifikasi.
- **Pencarian cepat** — `Cmd/Ctrl + K`, navigasi papan ketik, aksi langsung.
- **Dokumen hukum** — ketentuan layanan dan kebijakan privasi dalam panel, bukan tautan mati.

## Tumpukan

| Lapis | Pilihan |
| --- | --- |
| Kerangka | React 18 + Vite 6 |
| Gaya | Tailwind CSS 3, token di `tailwind.config.js` |
| Gerak | Framer Motion, satu kurva, 0.16–0.5 s |
| Gulir halus | Lenis pada kanvas dashboard |
| Ikon | Lucide, stroke 1.5 |
| Anotasi | Rough Notation, cyan `#00A3FF` |
| Animasi | Lottie (`src/assets/nodes.json`) |
| Huruf | Plus Jakarta Sans, IBM Plex Mono untuk angka |

## Menjalankan

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # keluaran ke dist/
```

Mode demo: email dan kata sandi apa pun (minimal 6 karakter) diterima. Untuk membuka langsung, pakai
`?as=admin` atau `?as=member`.

## Struktur

```
index.html
src/
  main.jsx        titik masuk
  App.jsx         peralihan masuk <-> panel, status peran
  Login.jsx       halaman masuk, Lottie, panel dokumen hukum
  Dashboard.jsx   sidebar kaca, topbar, kanvas, grafik, palet perintah
  ui.jsx          ikon, avatar, badge, orb ambient, modal
  data.js         data contoh (anggota, publikasi, acara, repositori)
  assets/nodes.json  animasi Lottie simpul jaringan
  index.css       token, komponen kaca, kerangka pemuatan
```

## Arah visual

Ultra-dark `#05070E` dengan dua sumber cahaya (cyan `#00A3FF`, violet `#9D00FF`) yang hanya hidup di
orb latar dan aksen. Panel memakai kaca asli: `rgba(13,18,36,0.65)` + `backdrop-blur(28px)` + rim 1px
`rgba(255,255,255,0.09)`. Kedalaman dari lapisan permukaan, bukan bayangan hitam tebal.

## Lisensi

MIT — dibuat untuk keperluan internal himpunan.
