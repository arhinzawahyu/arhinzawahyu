# PROJECT BRIEF — Makalahin (nama PROPOSED)

Aplikasi web fullstack untuk menulis makalah dengan bantuan AI, lengkap dengan referensi nyata (Crossref), format makalah kampus Indonesia, dan ekspor PDF + DOCX.

Status tiap keputusan: `CONFIRMED` (dijawab user) / `PROPOSED` (pilihan agent, menunggu persetujuan).

## A. Overview

| Item | Isi | Status |
|---|---|---|
| Nama proyek | Makalahin (repo: `makalahc`) | PROPOSED |
| Jenis | Web app fullstack + AI | CONFIRMED |
| Tujuan | Membantu mahasiswa menyusun makalah: kerangka, isi, sitasi, format, ekspor | CONFIRMED |
| Pengguna | Mahasiswa umum; daftar publik dengan Google; data privat per akun | CONFIRMED |
| Masalah | Menulis makalah lambat, format kampus berantakan, sitasi sering salah/kosong | CONFIRMED |
| Metrik sukses | Makalah berformat benar selesai diekspor (PDF/DOCX) per pengguna aktif | CONFIRMED |
| Non-goals | Kolaborasi realtime, pembayaran, aplikasi native, marketplace | CONFIRMED |

## B. Ruang lingkup produk

### Fitur v1 (semua MUST, dipilih user)
1. Login Google (satu-satunya metode).
2. Daftar makalah + buat baru (judul, topik, template).
3. Editor makalah dengan struktur bab standar (Bab I–V, subbab, daftar pustaka).
4. Chat AI di samping editor (parafrase, perluas, rangkum, ubah gaya bahasa).
5. Generate makalah utuh dari judul + topik (dijalankan per bab, streaming).
6. Pemeriksa/proofread (ejaan, konsistensi istilah, struktur bab).
7. Referensi dari Crossref (cari DOI/judul → metadata asli) + format APA 7 otomatis + sitasi dalam teks.
8. Auto-save + riwayat versi.
9. Statistik makalah (jumlah kata per bab, target panjang, progres).
10. Ekspor PDF + DOCX dengan format kampus.
11. Kuota AI harian per user.
12. Onboarding tur terpandu interaktif setelah login pertama (bukan langsung editor).

### Alur pengguna utama
Landing → Login Google → Dashboard (tur terpandu) → Buat makalah → Isi judul/topik → Generate kerangka → Tulis/generate per bab → Cari referensi Crossref → Proofread → Statistik → Ekspor PDF/DOCX.

### Peran
`user` (pemilik data). Tanpa panel admin, tanpa berbagi link publik.

## C. Arah visual

- **Art direction**: landing ekspresif (skeuomorphism nyata, parallax, scrollytelling, tombol 3D), aplikasi dalam tenang dan fokus menulis.
- **Palet**: `#F6F6F6` dasar, `#D6E4F0` permukaan/sekunder, `#1E56A0` aksen utama, `#163172` teks/aksen gelap. Light only.
- **Signature element**: animasi tangan/mesin menulis yang menyisipkan teks per bab (hero landing).
- **Tipografi**: judul serif (Fraunces / Instrument Serif) + body Inter (PROPOSED). Preview & ekspor makalah: Times New Roman 12 pt.
- **Ikon**: Phosphor Icons, weight `fill` — `@phosphor-icons/react`.
- **Komponen**: tombol 3D skeuomorphic (border bawah tebal, inner highlight, shadow nyata, active-state turun 2px), kartu kertas berlapis untuk makalah.
- **Animasi**: GSAP + ScrollTrigger + Lenis di landing; dashboard hanya transisi halaman/hover ringan. Wajib hormati `prefers-reduced-motion`.
- **Aksesibilitas**: kontras teks ≥ 4.5:1, navigasi keyboard, fokus terlihat, animasi bisa dimatikan.

## D. Arsitektur teknis

| Bagian | Pilihan | Status |
|---|---|---|
| Framework | Next.js (App Router) + TypeScript strict | CONFIRMED |
| Styling | Tailwind CSS | PROPOSED |
| Ikon | `@phosphor-icons/react` (weight fill) | CONFIRMED |
| Animasi | GSAP + ScrollTrigger + Lenis | CONFIRMED |
| Auth | Auth.js (NextAuth v5), Google provider | CONFIRMED |
| DB | Neon Postgres + Drizzle ORM | CONFIRMED |
| AI | Google Gemini, dipanggil hanya dari server | CONFIRMED |
| Referensi | Crossref REST API (tanpa key) | CONFIRMED |
| PDF | Print CSS + `window.print()` (tanpa headless browser) | PROPOSED |
| DOCX | library `docx` | CONFIRMED |
| Tur | `driver.js` | PROPOSED |
| Hosting | Vercel (`*.vercel.app`, domain menyusul) | CONFIRMED |
| Uji | Typecheck + build + uji akses data + Playwright E2E | CONFIRMED |

## E. Keamanan (ringkas)

- `GEMINI_API_KEY`, `DATABASE_URL`, `AUTH_SECRET`, `GOOGLE_CLIENT_ID/SECRET` hanya di env server.
- Setiap query data difilter `userId` dari sesi — bukan dari input klien.
- Validasi semua input dengan Zod; batas panjang bab dan pesan.
- Kuota AI 30 permintaan/user/hari (generate utuh dihitung per bab).
- Google-only login → tidak menyimpan password pengguna.
- Data privat; hapus akun = hapus makalah, referensi, chat (cascade).

## F. Rekayasa

- Struktur sederhana satu repo Next.js: `app/`, `lib/`, `db/`, `components/`, `docs/`, `tests/`.
- Format makalah: A4, margin 4-4-3-3 cm, TNR 12 pt, spasi 1.5, penomoran Bab I–V, daftar pustaka APA 7.
- Ekspor memakai struktur yang sama dengan preview agar hasil konsisten.

## G. Keputusan terbuka

1. Nama produk final — PROPOSED "Makalahin".
2. Font landing/dashboard — PROPOSED serif judul + Inter body.
3. Jumlah bab default template kampus (PROPOSED: Pendahuluan, Tinjauan Pustaka, Metode, Hasil & Pembahasan, Kesimpulan).
4. Batas kuota AI harian — PROPOSED 30 permintaan/user/hari.
5. Model Gemini — PROPOSED `gemini-2.5-flash`.
6. Cetak PDF bergantung dialog print browser (tanpa server-side rendering PDF).
