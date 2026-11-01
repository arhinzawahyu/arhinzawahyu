# Product

## Register

brand

> Hybrid setara: landing adalah permukaan brand (desain adalah produknya), dashboard & wizard adalah permukaan product (desain melayani tugas). Keduanya memakai bahasa visual yang sama.

## Users

Mahasiswa, akademisi, dosen, dan peneliti di Indonesia yang menulis makalah. Konteks: menit-menit sebelum tenggat, mengetik di laptop kampus atau HP, sambil mengurus format yang membosankan. Pekerjaan: "ubah draf acak saya menjadi makalah rapi standar nasional (PUEBI/EYD V) tanpa saya pikirkan formatnya."

## Product Purpose

Makalahin = SaaS pembuat makalah otomatis berstandar nasional: cover metadata, margin 4-4-3-3, Times New Roman 12pt spasi 1,5, sitasi APA 7/IEEE, ekspor PDF. Sukses = pengguna dapat PDF siap-cetak tanpa menyentuh pengaturan format. Nilai unik: presisi akademis yang terasa menyenangkan — tombol terasa fisik, kertas terasa nyata, glass terasa premium.

## Brand Personality

Tiga kata: **presisi, taktil, menenangkan**. Suara produk seperti asisten lab yang cekatan: bicara pasti, tanpa jargon, sedikit hangat. Emosi target: lega (bekerja format selesai), percaya diri (hasil standar nasional), senang (interaksi terasa mainan tapi serius).

## Anti-references

- Landing SaaS krem/paper generik dengan kartu rounded seragam + glow gradien (klise AI 2026).
- Estetika "galley proof editorial" versi lama (makalahc): serba kertas cetak, hairline biru toska, Montserrat/Poppins.
- Glassmorphism berlebihan: semua elemen blur, kontras rendah, teks susah dibaca.
- Dashboard admin template: sidebar gelap, kartu stat seragam, tabel generik.
- Tombol flat tanpa umpan balik fisik; animasi bounce/elastic yang norak.

## Design Principles

1. **Taktil yang jujur**: efek 3D/tekan hanya pada elemen yang benar-benar bisa diklik; klik harus punya respons fisik nyata.
2. **Kertas adalah objek utama**: preview A4 1:1 selalu terlihat seperti kertas asli, bukan mockup abstrak.
3. **Standar nasional itu fitur**: margin 4-4-3-3, PUEBI, sitasi ditampilkan sebagai fakta presisi (angka, mono), bukan dekorasi.
4. **Terang, kontras tinggi**: teks utama selalu ≥4,5:1; glass tidak pernah mengorbankan keterbacaan.
5. **Gerak dengan alasan**: scrollytelling menjelaskan alur produk; semua animasi punya jalan keluar `prefers-reduced-motion`.

## Accessibility & Inclusion

- Target WCAG 2.1 AA: kontras teks 4,5:1 (teks besar 3:1), fokus keyboard terlihat di semua kontrol taktil.
- `prefers-reduced-motion: reduce` ketat: Lenis + GSAP dimatikan, scrollytelling jadi tumpukan statis, tombol 3D jadi transisi warna singkat.
- Semua modal (`<dialog>`), form berlabel, ikon dekoratif `aria-hidden`.

## Stack & Palette (dikunci brief pemilik)

Next.js (App Router) + Tailwind v4 · GSAP ScrollTrigger + Lenis · @samasante/liquid-glass · RemixIcon · Plus Jakarta Sans + JetBrains Mono. Palet: `#FFFFFF` canvas, `#E3F6F5` glass surface, `#BAE8E8` mint highlight, `#272343` ink obsidian.
