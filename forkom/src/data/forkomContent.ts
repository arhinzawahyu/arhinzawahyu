import type {
  DivisiItem,
  HeroSlideItem,
  ProgramKerjaItem,
  VisiMisiData,
} from "@/types/forkom";

// Foto hero belum tersedia. Slide merujuk slot /images/hero-*.jpg dan tetap utuh lewat gradient cadangan.
export const heroSlides: HeroSlideItem[] = [
  {
    id: "pelantikan-rakor",
    imageUrl: "/images/hero-pelantikan.jpg",
    imageAlt:
      "Pengurus FORKOM Informatika dalam sesi pelantikan dan rapat kerja periode 2026",
    caption: "Pelantikan dan rapat kerja pengurus FORKOM Informatika periode 2026",
  },
  {
    id: "login-informatika",
    imageUrl: "/images/hero-login.jpg",
    imageAlt: "Peserta LOGIN Informatika 2026 mengikuti sesi pengenalan organisasi",
    caption: "LOGIN Informatika 2026, pengenalan organisasi bagi mahasiswa baru",
  },
  {
    id: "informatics-horizon",
    imageUrl: "/images/hero-horizon.jpg",
    imageAlt: "Pemaparan materi riset pada forum Informatics Horizon",
    caption: "Forum riset Informatics Horizon untuk mahasiswa lintas angkatan",
  },
  {
    id: "rakit-indrokilo",
    imageUrl: "/images/hero-rakit.jpg",
    imageAlt: "Kegiatan malam keakraban RAKIT Informatika di Indrokilo",
    caption: "Malam keakraban RAKIT Informatika di Indrokilo",
  },
];

export const visiMisi: VisiMisiData = {
  visi:
    "Menjadi wadah komunikasi dan kolaborasi mahasiswa Informatika yang menopang prestasi akademik, literasi riset, dan pengembangan keilmuan secara berkelanjutan.",
  misi: [
    "Menyelenggarakan forum koordinasi lintas angkatan agar informasi akademik dan organisasi sampai ke seluruh mahasiswa Informatika.",
    "Membangun budaya riset lewat pendampingan penulisan ilmiah, kelompok studi, dan penyiapan tim kompetisi.",
    "Menyediakan pelatihan praktis rekayasa perangkat lunak dan jaringan yang selaras dengan kebutuhan mata kuliah.",
    "Menyalurkan aspirasi mahasiswa kepada koordinator program studi secara tercatat dan dapat ditindaklanjuti.",
  ],
  mandatRdk:
    "RDK mengoordinasikan kelompok studi teknologi, pendampingan PKM dan publikasi ilmiah, serta penyiapan tim lomba mahasiswa Informatika.",
};

export const programKerja: ProgramKerjaItem[] = [
  {
    id: "login-informatika",
    code: "KD-01",
    title: "LOGIN Informatika",
    divisiSlug: "psdm",
    divisiLabel: "PSDM",
    status: "Terjadwal",
    periode: "Agustus 2026",
    featured: true,
    ringkas:
      "Latihan Organisasi dan Kepemimpinan Informatika: pengenalan struktur organisasi, budaya akademik, dan jejaring angkatan baru.",
    latarBelakang:
      "Mahasiswa baru Informatika masuk tanpa gambaran utuh soal struktur organisasi, alur akademik, dan forum yang bisa mereka pakai selama studi. LOGIN menutup jarak itu di awal semester.",
    tujuan: [
      "Memperkenalkan struktur, agenda, dan kanal komunikasi FORKOM Informatika.",
      "Menghubungkan mahasiswa baru dengan kakak angkatan dan kelompok studi yang relevan.",
      "Menyusun pemetaan minat awal sebagai dasar penempatan kelompok studi.",
    ],
    luaran: "Pemetaan minat angkatan baru dan daftar peserta kelompok studi.",
    penanggungJawab: "Divisi PSDM bersama Pengurus Harian",
    tahapan: [
      { label: "Pembukaan pendaftaran peserta", waktu: "Juli 2026" },
      { label: "Rangkaian sesi dan pendampingan", waktu: "Agustus 2026" },
      { label: "Penutupan dan evaluasi", waktu: "Akhir Agustus 2026" },
    ],
  },
  {
    id: "klinik-riset",
    code: "RDK-01",
    title: "Klinik Riset dan Publikasi Ilmiah",
    divisiSlug: "rdk",
    divisiLabel: "RDK",
    status: "Berjalan",
    periode: "Maret sampai Desember 2026",
    featured: true,
    ringkas:
      "Pendampingan penyusunan makalah, sistem pakar, dan proposal PKM dalam sesi klinik berkala bersama tim RDK.",
    latarBelakang:
      "Banyak mahasiswa Informatika menunda mengikuti PKM atau kompetisi karya tulis karena tidak tahu harus mulai dari mana. Klinik riset memberi pendampingan bertahap, bukan sekali jadi.",
    tujuan: [
      "Mendampingi penyusunan proposal PKM dan makalah ilmiah dari kerangka sampai revisi akhir.",
      "Menjaga kualitas metodologi dan penulisan pada karya yang diajukan mahasiswa.",
      "Menyiapkan tim yang akan mewakili program studi pada kompetisi tingkat nasional.",
    ],
    luaran: "Proposal PKM siap unggah dan draf makalah yang sudah direviu tim RDK.",
    penanggungJawab: "Divisi RDK (Riset dan Keilmuan)",
    tahapan: [
      { label: "Pembukaan kelompok bimbingan", waktu: "Maret 2026" },
      { label: "Sesi klinik dua pekanan", waktu: "April sampai Oktober 2026" },
      { label: "Reviu akhir dan pengunggahan", waktu: "November 2026" },
    ],
  },
  {
    id: "informatics-horizon",
    code: "RDK-02",
    title: "Informatics Horizon",
    divisiSlug: "rdk",
    divisiLabel: "RDK",
    status: "Terjadwal",
    periode: "Oktober 2026",
    featured: false,
    ringkas:
      "Seminar nasional dan bedah riset teknologi bersama pemateri dari luar kampus.",
    latarBelakang:
      "Diskusi riset di dalam kelas berhenti di batas mata kuliah. Informatics Horizon membuka percakapan dengan peneliti dan praktisi yang bekerja di luar lingkungan program studi.",
    tujuan: [
      "Membuka wawasan riset teknologi yang sedang berjalan di luar kampus.",
      "Menghubungkan mahasiswa dengan peneliti dan praktisi untuk potensi kolaborasi.",
      "Menjadi forum bedah karya riset mahasiswa sebelum diajukan ke kompetisi.",
    ],
    luaran: "Risalah seminar dan daftar kontak kolaborasi riset.",
    penanggungJawab: "Divisi RDK (Riset dan Keilmuan)",
    tahapan: [
      { label: "Pemilihan tema dan pemateri", waktu: "Agustus 2026" },
      { label: "Pelaksanaan seminar dan bedah riset", waktu: "Oktober 2026" },
      { label: "Penerbitan risalah", waktu: "November 2026" },
    ],
  },
  {
    id: "workshop-rpl-jaringan",
    code: "RDK-03",
    title: "Workshop Rekayasa Perangkat Lunak dan Jaringan",
    divisiSlug: "rdk",
    divisiLabel: "RDK",
    status: "Terlaksana",
    periode: "Februari sampai April 2026",
    featured: false,
    ringkas:
      "Pelatihan praktis pengembangan web modern dan konfigurasi jaringan, dirancang mengikuti materi mata kuliah.",
    latarBelakang:
      "Materi kuliah sering berhenti di teori sementara kebutuhan tugas besar menuntut praktik langsung. Workshop ini menjembatani keduanya dengan studi kasus yang bisa dipakai ulang.",
    tujuan: [
      "Melatih alur kerja pengembangan web dari repositori sampai deploy.",
      "Memperkenalkan konfigurasi jaringan dasar pada perangkat nyata.",
      "Menyediakan bahan latihan yang bisa dipakai ulang pada mata kuliah terkait.",
    ],
    luaran: "Repositori bahan latihan dan rekaman sesi untuk seluruh peserta.",
    penanggungJawab: "Divisi RDK (Riset dan Keilmuan)",
    tahapan: [
      { label: "Seri workshop web", waktu: "Februari sampai Maret 2026" },
      { label: "Seri workshop jaringan", waktu: "April 2026" },
      { label: "Evaluasi peserta", waktu: "Akhir April 2026" },
    ],
  },
  {
    id: "rakit-indrokilo",
    code: "PH-01",
    title: "RAKIT: Informatics Goes to Indrokilo",
    divisiSlug: "bph",
    divisiLabel: "Pengurus Harian",
    status: "Terjadwal",
    periode: "Desember 2026",
    featured: false,
    ringkas:
      "Malam keakraban dan outbound penguatan jejaring mahasiswa Informatika di Indrokilo.",
    latarBelakang:
      "Jejaring antar angkatan melemah setelah kegiatan kaderisasi selesai. RAKIT memberi ruang temu yang tidak berbentuk kelas atau rapat kerja.",
    tujuan: [
      "Menguatkan jejaring antar angkatan di luar forum akademik.",
      "Menjadi wadah evaluasi santai atas agenda organisasi sepanjang periode.",
      "Menyiapkan serah terima agenda tahun berikutnya.",
    ],
    luaran: "Catatan evaluasi periode dan kesepakatan agenda tahun berikutnya.",
    penanggungJawab: "Pengurus Harian",
    tahapan: [
      { label: "Perencanaan lokasi dan transportasi", waktu: "Oktober 2026" },
      { label: "Pelaksanaan malam keakraban", waktu: "Desember 2026" },
    ],
  },
  {
    id: "bank-aspirasi",
    code: "HA-01",
    title: "Bank Aspirasi dan Advokasi Akademik",
    divisiSlug: "humas-advokasi",
    divisiLabel: "Humas dan Advokasi",
    status: "Berjalan",
    periode: "Sepanjang periode 2026",
    featured: false,
    ringkas:
      "Kanal resmi penyampaian evaluasi perkuliahan kepada koordinator program studi, tercatat dan dapat ditindaklanjuti.",
    latarBelakang:
      "Keluhan akademik sering berhenti di percakapan antarmahasiswa tanpa sampai ke pengelola program studi. Bank aspirasi memberi jalur resmi dengan rekam jejak.",
    tujuan: [
      "Menyediakan satu kanal pengaduan yang jelas untuk persoalan akademik.",
      "Merangkum aspirasi berulang menjadi laporan berkala ke program studi.",
      "Memastikan setiap aspirasi mendapat status tindak lanjut.",
    ],
    luaran: "Rekapitulasi aspirasi per semester dan catatan tindak lanjut.",
    penanggungJawab: "Divisi Humas dan Advokasi",
    tahapan: [
      { label: "Pembukaan kanal aspirasi", waktu: "Sepanjang tahun" },
      { label: "Rekapitulasi semester ganjil", waktu: "Januari 2026" },
      { label: "Rekapitulasi semester genap", waktu: "Juli 2026" },
    ],
  },
];

export const divisiList: DivisiItem[] = [
  {
    slug: "bph",
    shortName: "BPH",
    fullName: "Badan Pengurus Harian",
    isCoreHighlight: false,
    koordinator: "Ketua dan Sekretaris Umum",
    mandate:
      "Mengoordinasikan agenda lintas divisi, mengelola administrasi organisasi, dan menjaga kesinambungan program kerja antar periode.",
    focusAreas: [
      "Koordinasi agenda dan rapat kerja",
      "Administrasi dan pelaporan organisasi",
      "Serah terima program antar periode",
    ],
  },
  {
    slug: "rdk",
    shortName: "RDK",
    fullName: "Riset dan Keilmuan",
    isCoreHighlight: true,
    koordinator: "Koordinator Riset dan Keilmuan",
    mandate:
      "Menjadi motor literasi riset, pengembangan perangkat lunak, kelompok studi teknologi, dan pendampingan kompetisi mahasiswa Informatika.",
    focusAreas: [
      "Klinik riset dan pendampingan PKM",
      "Kelompok studi teknologi",
      "Penyiapan tim kompetisi mahasiswa",
      "Workshop rekayasa perangkat lunak dan jaringan",
    ],
  },
  {
    slug: "psdm",
    shortName: "PSDM",
    fullName: "Pengembangan Sumber Daya Mahasiswa",
    isCoreHighlight: false,
    koordinator: "Koordinator PSDM",
    mandate:
      "Mengelola kaderisasi, pemetaan minat angkatan baru, dan pendampingan mahasiswa dalam kegiatan organisasi maupun akademik.",
    focusAreas: [
      "Kaderisasi dan orientasi angkatan baru",
      "Pemetaan minat dan penempatan kelompok studi",
      "Pendampingan mahasiswa bermasalah akademik",
    ],
  },
  {
    slug: "kominfo",
    shortName: "Kominfo",
    fullName: "Komunikasi dan Informasi",
    isCoreHighlight: false,
    koordinator: "Koordinator Kominfo",
    mandate:
      "Mengelola publikasi agenda, dokumentasi kegiatan, dan kanal informasi resmi organisasi kepada mahasiswa Informatika.",
    focusAreas: [
      "Publikasi agenda dan pengumuman",
      "Dokumentasi kegiatan",
      "Pengelolaan kanal informasi resmi",
    ],
  },
  {
    slug: "humas-advokasi",
    shortName: "Humas",
    fullName: "Hubungan Masyarakat dan Advokasi",
    isCoreHighlight: false,
    koordinator: "Koordinator Humas dan Advokasi",
    mandate:
      "Menjaga relasi organisasi dengan program studi dan pihak luar, serta mengelola aspirasi akademik mahasiswa sampai ke tahap tindak lanjut.",
    focusAreas: [
      "Kanal aspirasi akademik",
      "Relasi dengan program studi",
      "Kerja sama kegiatan lintas kampus",
    ],
  },
];

export const kategoriAspirasi = [
  "Usulan Riset RDK",
  "Evaluasi Akademik",
  "Kolaborasi Event",
  "Lainnya",
] as const;
