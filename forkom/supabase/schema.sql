-- Forkom Informatika · Supabase schema
-- Run in Supabase SQL editor (or `supabase db push`). Idempotent.

create extension if not exists "pgcrypto";

create table if not exists public.divisions (
  id          uuid primary key default gen_random_uuid(),
  slug        text not null unique,
  name        text not null,
  tagline     text not null,
  description text not null,
  focus       text not null,
  lead        text not null,
  goals       text[] not null default '{}',
  icon        text not null default 'code',
  sort_order  int not null default 0,
  published   boolean not null default true,
  created_at  timestamptz not null default now()
);

create table if not exists public.work_programs (
  id          uuid primary key default gen_random_uuid(),
  slug        text not null unique,
  title       text not null,
  description text not null,
  image       text not null,
  year        text not null,
  sort_order  int not null default 0,
  published   boolean not null default true,
  created_at  timestamptz not null default now()
);

create table if not exists public.events (
  id          uuid primary key default gen_random_uuid(),
  slug        text not null unique,
  title       text not null,
  kind        text not null,
  date        date not null,
  status      text not null check (status in ('upcoming','ongoing','completed')),
  description text not null,
  href        text not null default '#',
  href_label  text not null default 'Lihat detail',
  published   boolean not null default true,
  created_at  timestamptz not null default now()
);

create table if not exists public.posts (
  id         uuid primary key default gen_random_uuid(),
  slug       text not null unique,
  title      text not null,
  category   text not null,
  date       date not null,
  author     text not null,
  excerpt    text not null,
  href       text not null default '#',
  published  boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.registrations (
  id         uuid primary key default gen_random_uuid(),
  name       text not null check (char_length(name) between 2 and 80),
  email      text not null check (email ~* '^[^@\s]+@[^@\s]+\.[a-z]{2,}$'),
  division   text references public.divisions(slug) on update cascade on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.aspirations (
  id         uuid primary key default gen_random_uuid(),
  name       text check (name is null or char_length(name) between 2 and 80),
  category   text not null check (category in ('kritik','saran','ide','lainnya')),
  message    text not null check (char_length(message) between 10 and 1000),
  status     text not null default 'baru' check (status in ('baru','dibahas','selesai')),
  created_at timestamptz not null default now()
);

create index if not exists divisions_published_idx  on public.divisions (published, sort_order);
create index if not exists work_programs_pub_idx    on public.work_programs (published, sort_order);
create index if not exists events_pub_idx           on public.events (published, date desc);
create index if not exists posts_pub_idx            on public.posts (published, date desc);
create index if not exists registrations_email_idx  on public.registrations (email);
create index if not exists aspirations_status_idx   on public.aspirations (status, created_at desc);

alter table public.divisions     enable row level security;
alter table public.work_programs enable row level security;
alter table public.events        enable row level security;
alter table public.posts         enable row level security;
alter table public.registrations enable row level security;
alter table public.aspirations   enable row level security;

-- Public read for published content. No policies on registrations/aspirations:
-- those are written and read only with the service-role key (bypasses RLS).
drop policy if exists "public read published divisions" on public.divisions;
create policy "public read published divisions"  on public.divisions   for select using (published);
drop policy if exists "public read published programs" on public.work_programs;
create policy "public read published programs"   on public.work_programs for select using (published);
drop policy if exists "public read published events" on public.events;
create policy "public read published events"     on public.events      for select using (published);
drop policy if exists "public read published posts" on public.posts;
create policy "public read published posts"      on public.posts       for select using (published);

insert into public.divisions (slug, name, tagline, description, focus, lead, goals, icon, sort_order) values
  ('riset','Riset & Keilmuan','Akademik, lomba, publikasi',
   'Menjaga standar akademik anggota lewat kelas tambahan, kelompok belajar, dan pendampingan kompetisi.',
   'Kurikulum mentoring, kalender lomba, dan publikasi riset mahasiswa.','Rani Puspita',
   '{"Kelas pendamping tiap pekan","Pendampingan GEMASTIK & PKM"}','book',1),
  ('psdm','PSDM','Kaderisasi & kesejahteraan',
   'Mengelola rekrutmen, pembinaan pengurus, dan ruang aman bagi seluruh anggota organisasi.',
   'Kaderisasi berjenjang, evaluasi pengurus, dan pendampingan anggota.','Bagas Nugraha',
   '{"Latihan dasar kepemimpinan","Pendampingan 1-on-1 tiap bulan"}','users',2),
  ('medkom','Medkom & Humas','Konten, relasi, informasi',
   'Mengelola kanal informasi resmi, produksi konten visual, dan kemitraan dengan pihak luar.',
   'Publikasi kegiatan, dokumentasi, dan pengelolaan mitra.','Salsabila Karim',
   '{"Publikasi mingguan","10 mitra aktif per tahun"}','megaphone',3),
  ('entrepreneurship','Entrepreneurship','Pendanaan & unit usaha',
   'Mengembangkan unit usaha dan merchandise agar kegiatan organisasi mandiri secara pendanaan.',
   'Unit usaha, merchandise, dan sponsorship.','Yoga Pratama',
   '{"Merchandise edisi terbatas","Pendapatan mandiri 40% anggaran"}','rocket',4),
  ('teknologi','Teknologi & Inovasi','Riset & rekayasa produk',
   'Membangun dan merawat produk digital Forkom, dari situs profil sampai sistem absensi kegiatan.',
   'Pengembangan produk internal, automasi, dan standar teknis organisasi.','Arhinza Wahyu',
   '{"2 produk rilis per semester","Internal bootcamp bulanan"}','code',5),
  ('minat','Minat & Bakat','Komunitas & kompetisi',
   'Menaungi komunitas pemrograman, keamanan siber, desain, dan data melalui latihan rutin.',
   'Komunitas, turnamen internal, dan wadah karya.','Nadia Rahman',
   '{"4 komunitas aktif","Turnamen internal per semester"}','trophy',6)
on conflict (slug) do nothing;

insert into public.work_programs (slug, title, description, image, year, sort_order) values
  ('forkom-fest','Forkom Fest','Pameran karya mahasiswa informatika, kompetisi hackathon, dan talkshow industri dalam satu pekan.',
   'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1600&q=80','2026',1),
  ('code-night','Code Night','Sesi coding bersama tiap dua pekan — dari algoritma dasar sampai deploy produk nyata.',
   'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1600&q=80','2026',2),
  ('kuliah-industri','Kuliah Industri','Praktisi dari perusahaan teknologi berbagi jalur karier, standar kerja, dan portofolio yang dicari.',
   'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=1600&q=80','2025',3),
  ('bakti-digital','Bakti Digital','Pendampingan digitalisasi UMKM dan sekolah sekitar kampus oleh tim mahasiswa.',
   'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1600&q=80','2025',4)
on conflict (slug) do nothing;

insert into public.events (slug, title, kind, date, status, description, href, href_label) values
  ('forkom-fest-2026','Forkom Fest 2026','Kompetisi & pameran','2026-11-21','upcoming',
   'Hackathon 24 jam, pameran proyek mahasiswa, dan talkshow bareng praktisi industri.','#gabung','Daftar peserta'),
  ('bootcamp-desain-sistem','Coding Bootcamp Batch 7','Kelas intensif','2026-12-06','upcoming',
   'Empat sesi membangun aplikasi web dari nol: desain sistem, API, frontend, lalu deploy.','#gabung','Daftar peserta'),
  ('code-night-s3','Code Night Season 3','Latihan rutin','2026-10-01','ongoing',
   'Delapan pertemuan dua pekan sekali, jadi terbuka untuk semua angkatan.','#agenda','Lihat jadwal'),
  ('kuliah-industri-2026','Kuliah Industri: Data Engineering','Seminar teknis','2026-09-14','completed',
   '60 peserta, bersama data engineer dari tiga perusahaan. Rekaman tersedia di kanal resmi.','https://www.instagram.com/','Lihat dokumentasi'),
  ('bakti-digital-2026','Bakti Digital: Desa Sukamaju','Pengabdian','2026-08-02','completed',
   'Digitalisasi 12 UMKM dan satu perpustakaan sekolah bersama lima sekolah mitra.','https://www.instagram.com/','Lihat dokumentasi')
on conflict (slug) do nothing;

insert into public.posts (slug, title, category, date, author, excerpt, href) values
  ('riset-deteksi-sampah','Deteksi Sampah Plastik dengan YOLOv8 di Perangkat Tepi','Riset','2026-10-18','Riset & Keilmuan',
   'Mahasiswa informatika menguji model 6,2 MB yang berjalan 24 FPS di Raspberry Pi — dan apa yang gagal.','#artikel'),
  ('catatan-deploy','Catatan Deploy: Menekan Biaya Server Organisasi','Teknologi','2026-10-05','Teknologi & Inovasi',
   'Rangkuman cara menekan biaya hosting situs Forkom dari Rp 300 ribu jadi Rp 0 per bulan.','#artikel'),
  ('pengumuman-asistensi','Pengumuman: Jadwal Asistensi Proyek Akhir Semester Gasal','Prodi','2026-09-28','Akademik',
   'Slot asistensi dibuka 20 sesi per pekan. Cek jadwal dan ketentuan pengajuan topiknya di sini.','#artikel')
on conflict (slug) do nothing;
