# DESIGN.md — Makalahin

Arah visual ditentukan pemilik produk (dijawab di sesi briefing), bukan hasil default agent.

**Dial: ENERGY 3 / RHYTHM 3 / MOTION 3**

Design Read: landing untuk mahasiswa Indonesia yang menulis makalah, bahasa visual **galley proof editorial** (kertas cetak, crop mark, running head, folio, hairline, angka presisi), dial ENERGY 3 (berani menyapa), RHYTHM 3 (komposisi tiap seksi berbeda), MOTION 3 (scrollytelling penuh di landing).

Ronde v2 membuang bahasa "studio neon" sebelumnya: kartu bundar, badge pil, glow ganda, dan imbauan dekoratif dihapus. Yang tersisa hanya kertas sebagai objek utama.

## Identitas

- Produk: alat menulis makalah berbantuan AI. Objek nyata yang diwakili: kertas, margin, tinta, mesin tik.
- Kesan yang harus terasa: rapi, bisa dipercaya, terasa seperti alat tulis fisik yang enak dipakai.
- Elemen ikonik: halaman kertas dengan crop mark di hero, dan blueprint A4 beranotasi di `#format`.

## Palet (terang, dari pemilik produk)

Satu tema terang, tanpa toggle. Warna dari pemilik produk: `#EEF5FF`, `#B4D4FF`, `#86B6F6`, `#176B87`. Putih dipakai untuk permukaan terangkat karena kertas makalah putih dan butuh pemisah dari latar.

| Token | Nilai | Alasan |
|---|---|---|
| night | `#EEF5FF` | latar halaman |
| surface | `#FFFFFF` | seksi berselang, kertas, input, footer |
| line | `rgba(23,107,135,0.16)` | hairline toska, batas tanpa garis berat |
| rule | `rgba(23,107,135,0.34)` | hairline yang harus terbaca sebagai garis, bukan tekstur. Tinta yang sama, alpha lebih tinggi, bukan warna kelima |
| fg | `#176B87` | teks utama, 5,5:1 di atas night, 6,1:1 di atas putih |
| fg-muted | `#2E7488` | teks sekunder, 4,9:1 di atas night |
| hi | `#B4D4FF` | sorot di bawah kata judul dan latar seleksi |
| accent | `#86B6F6` | dekorasi saja, tidak dipakai untuk teks |
| ink | `#176B87` | isi tombol 3D |
| deep, muted, mist | `#163172`, `#4A5F82`, `#D6E4F0` | hanya di dalam kertas putih, meniru tinta cetak |

`#176B87` di atas `#B4D4FF` hanya 4,0:1, jadi blok `hi` tidak dipakai sebagai latar teks isi, hanya untuk kata judul besar (ambang teks besar 3:1) dan seleksi.

Kertas makalah tetap putih; pemisahnya bayangan bertinta toska `rgba(23,107,135,...)`, bukan hitam.

## Tipografi

- Judul: **Montserrat** (400/500/600), geometric dengan irama kapital lebar. Sanggup memegang headline 5,6rem tanpa terlihat diregangkan.
- Isi: **Plus Jakarta Sans**. Digambar untuk antarmuka padat teks berbahasa Indonesia.
- Label, folio, angka: **Poppins**. Satu keluarga geometris dengan display, jadi anotasi kecil terbaca sebagai satu suara. Token `--font-mono` dipertahankan (semua pengukuran dan folio sudah memanggilnya), hanya wajahnya berganti.
- Isi kertas: `--font-paper` = Times New Roman, satu-satunya font yang menyamai hasil ekspor. Preview tidak memakai huruf display.
- Label kecil huruf kapital berjarak lebar (`.label`), ukuran 11px, dipakai untuk penanda teknis: "Contoh tampilan", "hal. 1", "Tahap 01". Di `@layer components` supaya utility `text-[8px]` dan `tracking-*` bisa menimpanya.

## Gerak (MOTION 3)

| Animasi | Alasan |
|---|---|
| Mesin tik di hero | memperlihatkan produk bekerja, bukan dekorasi |
| Scrollytelling 3 tahap | menjelaskan alur kerja berurutan, panel kertas berganti isi |
| Parallax kertas hero | memberi kedalaman fisik, mendukung skeuomorphism |
| Reveal saat scroll | menandai awal seksi, bukan setiap elemen |

Pustaka: GSAP + ScrollTrigger + Lenis. Semua dimatikan saat `prefers-reduced-motion: reduce`, dan dalam mode itu ketiga visual scrollytelling ditumpuk statis. Animasi hanya `transform` dan `opacity`.

## Pola latar (adaptasi uiverse.io, lisensi MIT, warna diganti ke palet)

| Pola | Pemakaian | Alasan |
|---|---|---|
| `.pattern-rain` | hero | jejak cahaya jatuh pelan, mengesankan mesin yang sedang bekerja; `opacity 0.18`, mask 45% atas |
| `.pattern-grid` | seksi penutup | grid halaman dengan mask melingkar |
| `.pattern-grid-tight` | panel scrollytelling | grid lebih rapat, terkurung di panel |
| `.pattern-glow` | hero dan penutup | `radial-gradient(125% 125% at 50% 6%, night 34%, hi 100%)`, hanya warna palet sebagai stop |

Hujan cahaya hanya di hero. Satu efek bergerak per layar, agar tidak bersaing dengan scrollytelling. Enam lapisan pernah dicoba dan terbaca sebagai garis nyasar yang melintasi judul, jadi dipakai tiga.

## Komponen

- **Kertas `.sheet`**: putih, radius 2 px, `0 0 0 1px` rim tinta + satu bayangan jatuh bertinta. Tanpa bingkai berat.
- **Crop mark** (`TrimMarks`): empat sudut siku 13 px di luar kertas. Satu-satunya perangkat dekoratif di halaman; seksi lain tidak diberi hiasan.
- **Ruler** (`.ruler`): pita berskala di kiri blueprint `#format`, label "0" dan "297" di luar pita, rata kanan kolom ruler.
- **Tombol 3D `.btn3d`**: bibir 4 px, highlight dalam, turun 2 px saat ditekan. Unlayered supaya menang atas utility padding.
- **Highlight kata "begadang"**: elemen absolut di dalam `<em>`, bar tipis `h-[0.085em]` di bawah descender, diputar `-0.6deg`. Bukan gradient latar.
- **Running head + folio**: strip atas "Contoh tampilan / hal. 1" di hero, dan footer folio `absolute inset-x-5 bottom-3` di panel `#alur`.
- Radius: 2 px kertas, 10 px tombol. Tidak ada kartu pil.

## Aturan tata letak

- Setiap seksi punya komposisi berbeda: split, sticky-scrollytelling, daftar label-isi, spesifikasi + blueprint, penutup terpusat.
- Satu titik fokus per layar. Ruang kosong dipakai sebagai pemisah, bukan sisa.
- Grid konten `max-w-[76rem]`, padding `px-5`, `py-24` sampai `py-28`.

## Skala tipografi

- H1 `clamp(2.9rem, 6.6vw, 5.6rem)`, leading `0.92`, tracking `-0.03em`.
- Judul seksi `clamp(2rem, 4.2vw, 3.1rem)`, leading `1.02`, tracking `-0.02em`, dibatasi `18–26ch`.
- Grid hero `1.02fr / 0.98fr`; kertas menembus margin kanan (`-mr-24` di `lg`).
- `#fitur`: judul penuh di atas, baris `md:grid-cols-[15rem_1fr]` dengan hairline per baris.
- `#format`: kolom kanan `23rem`, kertas `max-w-[22rem]`, area tulis inset `13.5% 14.3% 10.1% 19%` (`atas kanan bawah kiri`), teks sheet 7,5 px supaya skala 12 pt terbaca jujur.

## Kondisi (state)

Landing statis tanpa data, jadi keadaan kosong/loading/error tidak berlaku di sini. Halaman aplikasi (dashboard, editor) wajib punya ketiganya dan dicatat di `docs/SPEC.md`.

## Yang belum ada (jujur)

- Login Google belum dibuka. CTA "Mulai" adalah anchor `#mulai` berisi form `mailto:` dan catatan bahwa login belum aktif, bukan tautan mati ke `/dashboard`.
- Tidak ada testimoni, jumlah pengguna, atau klaim keamanan karena belum ada data nyata.
