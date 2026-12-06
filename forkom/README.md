# Forkom Informatika — Portal Ekosistem

Portal resmi dan manajemen arsip Forum Komunikasi Informatika: database anggota, publikasi CMS, agenda,
dan repositori riset dalam satu panel.

![React](https://img.shields.io/badge/React-18-F8FAFC?style=flat-square&logo=react&logoColor=0066FF)
![Vite](https://img.shields.io/badge/Vite-6-F8FAFC?style=flat-square&logo=vite&logoColor=0066FF)
![Tailwind](https://img.shields.io/badge/Tailwind-3-F8FAFC?style=flat-square&logo=tailwindcss&logoColor=0066FF)
![License](https://img.shields.io/badge/license-MIT-F8FAFC?style=flat-square)

## Fitur

- **Masuk split-bento** — kolom kiri menampilkan merek, simpul Lottie, dua kartu mini mengambang, dan
  kutipan; kolom kanan formulir kaca dengan tab Mahasiswa / Pengurus CMS, tampilkan kata sandi, dan SSO.
- **Ikhtisar** — empat kartu KPI kaca dengan sparkline cyan/violet, grafik pertumbuhan 12 bulan, log
  aktivitas.
- **Publikasi CMS** — tabel draf, tinjauan, terbit dengan lencana status.
- **Database anggota** — tabel nama, divisi, angkatan, status.
- **Agenda, repositori, konfigurasi** — kursi acara, arsip berkas, preferensi notifikasi.
- **Pencarian cepat** — `Cmd/Ctrl + K`, navigasi papan ketik.
- **Dokumen hukum** — ketentuan layanan dan kebijakan privasi dalam panel.

## Tumpukan

| Lapis | Pilihan |
| --- | --- |
| Kerangka | React 18 + Vite 6 |
| Gaya | Tailwind CSS 3, token di `tailwind.config.js` |
| Gerak | Framer Motion |
| Gulir halus | Lenis pada kanvas dashboard |
| Ikon | Lucide, stroke 1.5 |
| Anotasi | Rough Notation, `#0066FF` dan `#D946EF` |
| Animasi | Lottie (`src/assets/nodes.json`) |
| Huruf | Plus Jakarta Sans, IBM Plex Mono |

## Menjalankan

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # keluaran ke dist/
```

Mode demo: email dan kata sandi apa pun (minimal 6 karakter) diterima. Buka langsung dengan `?as=admin`
atau `?as=member`.

## Struktur

```
index.html
src/
  main.jsx         titik masuk
  App.jsx          peralihan masuk <-> panel, status peran
  Login.jsx        halaman masuk split-bento, Lottie, panel dokumen hukum
  Dashboard.jsx    sidebar kaca, topbar, kanvas, grafik, palet perintah
  ui.jsx           ikon, avatar, lencana, orb ambient, modal
  data.js          data contoh (anggota, publikasi, acara, repositori)
  assets/nodes.json   animasi Lottie simpul jaringan
  index.css        token, komponen kaca, kerangka pemuatan
```

## Arah visual

Ice white `#F8FAFC` dengan dua sumber cahaya difus (cyan `rgba(0,163,255,0.16)`, violet
`rgba(189,0,255,0.11)`). Panel kaca putih `rgba(255,255,255,0.72)` dengan `blur(24px)`, rim specular 1px,
dan bayangan biru bertingkat. Aksen gradasi `#0066FF → #4338CA → #9333EA` hanya pada aksi utama dan
indikator aktif.

## Lisensi

MIT — dibuat untuk keperluan internal himpunan.
