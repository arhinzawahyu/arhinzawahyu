# Forkom Informatika — Panel Arsip

Panel pengurus Forum Komunikasi Informatika: direktori anggota, berita dan artikel, agenda acara, dan
repositori dalam satu tempat. Dibangun sebagai antarmuka kerja, bukan halaman pemasaran.

![React](https://img.shields.io/badge/React-18-171A1F?style=flat-square&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-171A1F?style=flat-square&logo=vite&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind-3-171A1F?style=flat-square&logo=tailwindcss&logoColor=white)
![License](https://img.shields.io/badge/license-MIT-171A1F?style=flat-square)

## Isi

- **Masuk** — formulir akun kampus, pemilih mode demo (pengurus / anggota), tautan dokumen hukum.
- **Ikhtisar** — satu grafik pertumbuhan anggota, tiga angka pendukung, log aktivitas, agenda dengan
  keterisian kursi, tulisan terbaru.
- **Direktori anggota** — tabel enam baris contoh dengan status aktif/cuti.
- **Repositori & pengaturan** — daftar arsip berkas dan preferensi notifikasi.
- **Pencarian cepat** — `Cmd/Ctrl + K`, navigasi papan ketik, membuka bagian atau aksi.
- **Dokumen hukum** — ketentuan layanan dan kebijakan privasi tersedia sebagai panel, bukan tautan mati.

## Tumpukan

| Lapis | Pilihan |
| --- | --- |
| Kerangka | React 18 + Vite 6 |
| Gaya | Tailwind CSS 3 (token di `tailwind.config.js`) |
| Gerak | Framer Motion (satu kurva, 0.14–0.24 s) |
| Gulir halus | Lenis, dibatasi pada kolom dan kanvas |
| Ikon | Tabler Icons, 1 ukuran, 1 tebal garis |
| Anotasi | Rough Notation, satu kali di halaman masuk |
| Huruf | Instrument Sans, Instrument Serif, IBM Plex Mono |

## Menjalankan

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # keluaran ke dist/
```

Mode demo: halaman masuk menerima email dan kata sandi apa pun (minimal 6 karakter). Untuk membuka
langsung panel pengurus tanpa formulir, tambahkan `?as=admin` atau `?as=member` pada URL.

## Struktur

```
index.html
src/
  main.jsx        titik masuk
  App.jsx         peralihan masuk <-> panel, status peran
  Login.jsx       halaman masuk + panel dokumen hukum
  Dashboard.jsx   sidebar, topbar, kanvas, grafik, palet perintah
  ui.jsx          ikon, nomor arsip, avatar, modal, merek
  data.js         data contoh (anggota, artikel, acara, repositori)
  index.css       token, komponen dasar, kerangka pemuatan
```

## Arah desain

Panel ini menghindari pola yang membuat antarmuka terlihat dihasilkan mesin: latar krem hangat
`#F4F3EE`, bukan putih murni; satu warna aksen kobal `#1B46C2` yang dipakai hemat; garis rambut 1px
sebagai pembentuk kedalaman, bukan bayangan tebal; tanpa gradasi teks, tanpa bola cahaya, tanpa kaca
buram. Kekayaan visual ditaruh di isi: grafik anggota yang digambar tangan, tipografi editorial pada
kartu artikel, dan nomor arsip monospace sebagai penanda bagian.

`ponytail:` animasi Lottie belum dipakai karena tidak ada berkas animasi di repositori. Tambahkan
`lottie-react` beserta satu berkas `.json` bila ilustrasi gerak diperlukan di halaman masuk.

## Lisensi

MIT — dibuat untuk keperluan internal himpunan.
