# Forkom Informatika

Landing page organisasi: Next.js 15 (App Router) · TypeScript · Tailwind · GSAP ScrollTrigger · Lenis · Embla · Supabase.

## Jalankan

```bash
npm install
cp .env.example .env.local   # opsional
npm run dev
```

Tanpa env Supabase, konten dibaca dari `lib/content.ts` (seed). Dengan env terisi, konten dibaca dari Supabase dan otomatis fallback ke seed jika query gagal.

## Database

Jalankan `supabase/schema.sql` di SQL editor Supabase. Tabel: `divisions`, `work_programs`, `registrations`. RLS aktif; konten hanya-baca publik, `registrations` ditulis lewat service-role dari `app/api/join`.

## Struktur

```
app/            layout, page (server component, ISR 1 jam), api/join, robots, sitemap
components/     Header, HeroCarousel (Embla + parallax), RevealText (pin + scrub),
                BentoGrid, JoinForm (+toast), SmoothScroll (Lenis↔GSAP), Icons
lib/            content (seed + tipe), supabase (klien server + getContent), rate-limit
supabase/       schema.sql
```

## Catatan keamanan

- `view-source` hanya menampilkan HTML hasil render server; komponen React tidak pernah dikirim. Chunk JS diminifikasi SWC — tidak ada plugin obfuscator tambahan karena tidak menambah proteksi nyata (kode klien selalu bisa dibaca dari bundle).
- CSP, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy` di `next.config.mjs`.
- CSP memakai `script-src 'unsafe-inline'` karena Next menyisipkan inline script hidrasi. Untuk menghapusnya, tambahkan nonce via middleware.
- Rate limit `/api/join`: 5 permintaan/menit per IP, in-memory (per instance). Ganti ke Upstash/Redis bila multi-instance.

## Deploy

`npm run build && npm start`, atau Vercel. Set `NEXT_PUBLIC_SITE_URL`, `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`.
