export type IconKey = 'riset' | 'psdm' | 'medkom' | 'entrepreneurship' | 'teknologi' | 'minat';

export type Division = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  focus: string;
  lead: string;
  goals: string[];
  icon: IconKey;
};

export type WorkProgram = {
  slug: string;
  title: string;
  description: string;
  image: string;
  year: string;
};

export type EventStatus = 'upcoming' | 'ongoing' | 'completed';

export type ForkomEvent = {
  slug: string;
  title: string;
  kind: string;
  date: string;
  status: EventStatus;
  description: string;
  href: string;
  hrefLabel: string;
};

export type Post = {
  slug: string;
  title: string;
  category: string;
  date: string;
  author: string;
  excerpt: string;
  href: string;
};

export type Stat = { label: string; value: number; suffix?: string };

export const stats: Stat[] = [
  { label: 'Pengurus aktif', value: 48 },
  { label: 'Divisi', value: 6 },
  { label: 'Program kerja', value: 14 },
  { label: 'Mahasiswa terjangkau', value: 320, suffix: '+' },
];

/** Seed content. Also the offline fallback when Supabase env vars are absent. */
export const divisions: Division[] = [
  {
    slug: 'riset',
    name: 'Riset & Keilmuan',
    tagline: 'Akademik, lomba, publikasi',
    description: 'Menjaga standar akademik anggota lewat kelas tambahan, kelompok belajar, dan pendampingan kompetisi.',
    focus: 'Kurikulum mentoring, kalender lomba, dan publikasi riset mahasiswa.',
    lead: 'Rani Puspita',
    goals: ['Kelas pendamping tiap pekan', 'Pendampingan GEMASTIK & PKM'],
    icon: 'riset',
  },
  {
    slug: 'psdm',
    name: 'PSDM',
    tagline: 'Kaderisasi & kesejahteraan',
    description: 'Mengelola rekrutmen, pembinaan pengurus, dan ruang aman bagi seluruh anggota organisasi.',
    focus: 'Kaderisasi berjenjang, evaluasi pengurus, dan pendampingan anggota.',
    lead: 'Bagas Nugraha',
    goals: ['Latihan dasar kepemimpinan', 'Pendampingan 1-on-1 tiap bulan'],
    icon: 'psdm',
  },
  {
    slug: 'medkom',
    name: 'Medkom & Humas',
    tagline: 'Konten, relasi, informasi',
    description: 'Mengelola kanal informasi resmi, produksi konten visual, dan kemitraan dengan pihak luar.',
    focus: 'Publikasi kegiatan, dokumentasi, dan pengelolaan mitra.',
    lead: 'Salsabila Karim',
    goals: ['Publikasi mingguan', '10 mitra aktif per tahun'],
    icon: 'medkom',
  },
  {
    slug: 'entrepreneurship',
    name: 'Entrepreneurship',
    tagline: 'Pendanaan & unit usaha',
    description: 'Mengembangkan unit usaha dan merchandise agar kegiatan organisasi mandiri secara pendanaan.',
    focus: 'Unit usaha, merchandise, dan sponsorship.',
    lead: 'Yoga Pratama',
    goals: ['Merchandise edisi terbatas', 'Pendapatan mandiri 40% anggaran'],
    icon: 'entrepreneurship',
  },
  {
    slug: 'teknologi',
    name: 'Teknologi & Inovasi',
    tagline: 'Riset & rekayasa produk',
    description: 'Membangun dan merawat produk digital Forkom, dari situs profil sampai sistem absensi kegiatan.',
    focus: 'Pengembangan produk internal, automasi, dan standar teknis organisasi.',
    lead: 'Arhinza Wahyu',
    goals: ['2 produk rilis per semester', 'Internal bootcamp bulanan'],
    icon: 'teknologi',
  },
  {
    slug: 'minat',
    name: 'Minat & Bakat',
    tagline: 'Komunitas & kompetisi',
    description: 'Menaungi komunitas pemrograman, keamanan siber, desain, dan data melalui latihan rutin.',
    focus: 'Komunitas, turnamen internal, dan wadah karya.',
    lead: 'Nadia Rahman',
    goals: ['4 komunitas aktif', 'Turnamen internal per semester'],
    icon: 'minat',
  },
];

export const workPrograms: WorkProgram[] = [
  {
    slug: 'forkom-fest',
    title: 'Forkom Fest',
    description: 'Pameran karya mahasiswa informatika, kompetisi hackathon, dan talkshow industri dalam satu pekan.',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1600&q=80',
    year: '2026',
  },
  {
    slug: 'code-night',
    title: 'Code Night',
    description: 'Sesi coding bersama tiap dua pekan — dari algoritma dasar sampai deploy produk nyata.',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1600&q=80',
    year: '2026',
  },
  {
    slug: 'kuliah-industri',
    title: 'Kuliah Industri',
    description: 'Praktisi dari perusahaan teknologi berbagi jalur karier, standar kerja, dan portofolio yang dicari.',
    image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=1600&q=80',
    year: '2025',
  },
  {
    slug: 'bakti-digital',
    title: 'Bakti Digital',
    description: 'Pendampingan digitalisasi UMKM dan sekolah sekitar kampus oleh tim mahasiswa.',
    image: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1600&q=80',
    year: '2025',
  },
];

export const events: ForkomEvent[] = [
  {
    slug: 'forkom-fest-2026',
    title: 'Forkom Fest 2026',
    kind: 'Kompetisi & pameran',
    date: '2026-11-21',
    status: 'upcoming',
    description: 'Hackathon 24 jam, pameran proyek mahasiswa, dan talkshow bareng praktisi industri.',
    href: '#gabung',
    hrefLabel: 'Daftar peserta',
  },
  {
    slug: 'bootcamp-desain-sistem',
    title: 'Coding Bootcamp Batch 7',
    kind: 'Kelas intensif',
    date: '2026-12-06',
    status: 'upcoming',
    description: 'Empat sesi membangun aplikasi web dari nol: desain sistem, API, frontend, lalu deploy.',
    href: '#gabung',
    hrefLabel: 'Daftar peserta',
  },
  {
    slug: 'code-night-s3',
    title: 'Code Night Season 3',
    kind: 'Latihan rutin',
    date: '2026-10-01',
    status: 'ongoing',
    description: 'Delapan pertemuan dua pekan sekali, jadi terbuka untuk semua angkatan.',
    href: '#agenda',
    hrefLabel: 'Lihat jadwal',
  },
  {
    slug: 'kuliah-industri-2026',
    title: 'Kuliah Industri: Data Engineering',
    kind: 'Seminar teknis',
    date: '2026-09-14',
    status: 'completed',
    description: '60 peserta, bersama data engineer dari tiga perusahaan. Rekaman tersedia di kanal resmi.',
    href: 'https://www.instagram.com/',
    hrefLabel: 'Lihat dokumentasi',
  },
  {
    slug: 'bakti-digital-2026',
    title: 'Bakti Digital: Desa Sukamaju',
    kind: 'Pengabdian',
    date: '2026-08-02',
    status: 'completed',
    description: 'Digitalisasi 12 UMKM dan satu perpustakaan sekolah bersama lima sekolah mitra.',
    href: 'https://www.instagram.com/',
    hrefLabel: 'Lihat dokumentasi',
  },
];

export const posts: Post[] = [
  {
    slug: 'riset-deteksi-sampah',
    title: 'Deteksi Sampah Plastik dengan YOLOv8 di Perangkat Tepi',
    category: 'Riset',
    date: '2026-10-18',
    author: 'Riset & Keilmuan',
    excerpt: 'Mahasiswa informatika menguji model 6,2 MB yang berjalan 24 FPS di Raspberry Pi — dan apa yang gagal.',
    href: '#artikel',
  },
  {
    slug: 'catatan-deploy',
    title: 'Catatan Deploy: Menekan Biaya Server Organisasi',
    category: 'Teknologi',
    date: '2026-10-05',
    author: 'Teknologi & Inovasi',
    excerpt: 'Rangkuman cara menekan biaya hosting situs Forkom dari Rp 300 ribu jadi Rp 0 per bulan.',
    href: '#artikel',
  },
  {
    slug: 'pengumuman-asistensi',
    title: 'Pengumuman: Jadwal Asistensi Proyek Akhir Semester Gasal',
    category: 'Prodi',
    date: '2026-09-28',
    author: 'Akademik',
    excerpt: 'Slot asistensi dibuka 20 sesi per pekan. Cek jadwal dan ketentuan pengajuan topiknya di sini.',
    href: '#artikel',
  },
];

export const visionLines = [
  'Menjadi forum komunikasi mahasiswa informatika yang tumbuh bersama, berkarya nyata, dan berdampak bagi masyarakat.',
];

export const missionLines = [
  'Menyediakan ruang belajar yang inklusif bagi setiap mahasiswa.',
  'Menghubungkan mahasiswa dengan industri dan alumni.',
  'Mendorong karya teknologi yang menyelesaikan masalah nyata.',
];

export const secretariat = {
  name: 'Sekretariat Forkom Informatika',
  address: 'Gedung C Lantai 2, Ruang C-204, Fakultas Ilmu Komputer',
  city: 'Jl. Pendidikan No. 12, Bandung 40252',
  hours: 'Senin–Jumat, 09.00–16.00 WIB',
  email: 'halo@forkom-informatika.id',
  whatsapp: '+62 812-3456-7890',
  whatsappHref: 'https://wa.me/6281234567890',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Fakultas+Ilmu+Komputer+Bandung',
  socials: [
    { label: 'Instagram', href: 'https://www.instagram.com/' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
    { label: 'GitHub', href: 'https://github.com/' },
  ],
};
