# SPEC — Makalahin

Kontrak teknis: skema DB, API, animasi, uji. Semua mengikuti `docs/PROJECT_BRIEF.md`.

## 1. Skema database (Neon Postgres + Drizzle)

```
users            id uuid pk, name, email unique, image, created_at
accounts         (Auth.js) provider, provider_account_id, user_id fk
sessions         (Auth.js) session_token, user_id fk, expires
papers           id uuid pk, user_id fk cascade, title, topic, template default 'kampus',
                 target_words int default 3000, status draft|done, created_at, updated_at
sections         id uuid pk, paper_id fk cascade, order int, heading, content text,
                 word_count int, updated_at
references       id uuid pk, paper_id fk cascade, doi, title, authors text, year int,
                 container, url, apa text, created_at  -- unique(paper_id, doi)
chat_messages    id uuid pk, paper_id fk cascade, role user|assistant, content text,
                 section_id fk null, created_at
revisions        id uuid pk, paper_id fk cascade, snapshot jsonb, label, created_at
ai_usage         id uuid pk, user_id fk cascade, kind chat|generate|proofread, tokens int,
                 created_at  -- index (user_id, created_at)
```

Aturan: semua tabel anak terhapus lewat cascade; setiap endpoint memverifikasi `papers.user_id = session.user.id`.

## 2. API (Route Handlers, semua butuh sesi)

| Metode | Path | Fungsi |
|---|---|---|
| GET/POST | `/api/papers` | daftar & buat makalah (+ bab default) |
| GET/PATCH/DELETE | `/api/papers/[id]` | detail, ubah judul/topik/status, hapus |
| PATCH | `/api/papers/[id]/sections/[sid]` | simpan isi bab (auto-save, hitung kata) |
| POST | `/api/papers/[id]/sections/[sid]/ai` | aksi per bab: `write`, `expand`, `proofread` (stream) |
| POST | `/api/papers/[id]/chat` | chat asisten, streaming teks, kuota dicek |
| POST | `/api/papers/[id]/generate` | generate kerangka, lalu isi per bab (satu request per bab) |
| GET | `/api/papers/[id]/references` | daftar referensi |
| POST | `/api/papers/[id]/references` | cari Crossref (`?q=`) atau simpan DOI terpilih |
| DELETE | `/api/papers/[id]/references/[rid]` | hapus referensi |
| GET | `/api/papers/[id]/export?format=pdf\|docx` | DOCX biner; PDF lewat halaman cetak |
| GET | `/api/papers/[id]/revisions` | riwayat; POST untuk snapshot manual |

Kontrak AI: body `{ action, sectionId?, instruction? }`; balasan `text/event-stream`; server memakai `GEMINI_API_KEY` dan menghitung kuota sebelum memanggil model. Batas: 30 permintaan/hari, pesan ≤ 4000 karakter, isi bab ≤ 60.000 karakter.

Crossref: `GET https://api.crossref.org/works?query.bibliographic=<q>&rows=10&select=DOI,title,author,issued,container-title,URL`. Pemetaan ke APA 7 dilakukan di server (satu fungsi murni, ada uji).

## 3. Format makalah (satu sumber kebenaran)

`lib/format.ts` mengekspor konstanta + fungsi pembentuk APA. Preview, print CSS, dan DOCX memakai nilai yang sama: A4, margin atas/kiri 4 cm, bawah/kanan 3 cm, Times New Roman 12 pt, line-height 1.5, indentasi paragraf 1.25 cm, judul bab kapital tengah.

## 4. Animasi

Landing (`app/(marketing)`):
1. Hero: mesin penulis AI mengetik kalimat → GSAP timeline, sekali jalan, `reduced-motion` → tampil utuh.
2. Scrollytelling: 3 tahap (Kerangka → Isi → Sitasi) dengan ScrollTrigger pin, Lenis untuk smooth scroll.
3. Parallax lapisan kertas + pola SVG halus (titik/grid) di latar.
4. Tombol 3D skeuomorphic: `box-shadow` ganda + `translateY(2px)` saat `:active`.

Dashboard: transisi halaman `opacity/translate` 200 ms, hover 3D ringan pada kartu. Tidak ada Lenis di area editor.

Kinerja: animasi hanya `transform`/`opacity`; GSAP dan Lenis dimuat dinamis di landing; matikan semua saat `prefers-reduced-motion: reduce`.

## 5. Uji & kriteria terima

Automatis:
- `tsc --noEmit`, `next build`, `eslint`.
- `tests/format.test.ts` (assert) — APA 7 untuk artikel jurnal, buku, tanpa tahun.
- `tests/access.test.ts` — user B tidak bisa membaca/menulis makalah user A (harus 404).
- Playwright E2E (auth di-mock, AI di-mock): login → tur → buat makalah → isi bab → tambah referensi → ekspor DOCX.

Manual: alur di atas di 375 px, 768 px, 1440 px; kontras dan keyboard; animasi mati saat reduced motion.

Diterima jika: build sukses, seluruh uji otomatis lulus, tidak ada kebocoran data antar akun, ekspor PDF/DOCX sesuai format, kuota AI menolak permintaan ke-31.

## 6. Struktur repo

```
app/(marketing)/page.tsx        landing GSAP
app/(app)/dashboard/page.tsx    daftar makalah + tur
app/(app)/papers/[id]/page.tsx  editor + chat + sidebar
app/api/...                     route handlers
components/                     ui, editor, chat, references, motion
db/schema.ts, db/index.ts
lib/{auth,ai,crossref,format,quota,validate}.ts
docs/, tests/
```
