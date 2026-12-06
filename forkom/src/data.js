export const period = 'Oktober 2026'

export const metrics = [
  {
    key: 'members',
    label: 'Anggota terdaftar',
    value: '2.840',
    delta: '+12,4%',
    vs: 'vs bulan lalu',
    note: 'Mahasiswa aktif dan alumni terverifikasi',
    spark: [18, 24, 21, 30, 28, 36, 41, 52],
    tone: 'cyan',
  },
  {
    key: 'pubs',
    label: 'Draf & artikel terbit',
    value: '148',
    delta: '+9',
    vs: 'vs bulan lalu',
    note: '21 draf, 7 menunggu tinjauan redaksi',
    spark: [12, 15, 14, 19, 17, 24, 26, 32],
    tone: 'violet',
  },
  {
    key: 'events',
    label: 'Agenda mendatang',
    value: '6',
    delta: '4 internal',
    vs: '2 lokakarya',
    note: 'Kursi terisi rata-rata 74%',
    spark: [8, 9, 11, 10, 12, 14, 13, 16],
    tone: 'cyan',
  },
  {
    key: 'uptime',
    label: 'Health server & basis data',
    value: '99,9%',
    delta: 'optimal',
    vs: '30 hari',
    note: 'Satu insiden, total 8 menit henti',
    spark: [22, 20, 23, 21, 24, 23, 25, 24],
    tone: 'violet',
  },
]

export const growth = [1820, 1936, 2008, 2062, 2176, 2252, 2340, 2388, 2476, 2580, 2668, 2840]

export const activities = [
  { actor: 'Nadia Prameswari', initials: 'NP', action: 'menerbitkan artikel', target: 'Panduan magang semester gasal', time: '12 menit lalu', kind: 'Artikel' },
  { actor: 'Rizky Adhitama', initials: 'RA', action: 'menambahkan 24 anggota', target: 'Angkatan 2025', time: '1 jam lalu', kind: 'Anggota' },
  { actor: 'Salsabila Putri', initials: 'SP', action: 'membuka pendaftaran', target: 'Workshop Git Lanjutan', time: '3 jam lalu', kind: 'Acara' },
  { actor: 'Bagas Nurwanto', initials: 'BN', action: 'memperbarui', target: 'Repositori Algoritma Dasar', time: 'Kemarin, 16:40', kind: 'Repositori' },
  { actor: 'Yohana Sinaga', initials: 'YS', action: 'meninjau', target: 'Laporan keuangan September', time: 'Kemarin, 11:02', kind: 'Divisi' },
]

export const cmsRows = [
  {
    title: 'Kenapa struktur data tetap relevan setelah framework berganti',
    author: 'Nadia Prameswari',
    date: '28 Okt 2026',
    tag: 'Kurikulum',
    status: 'Published',
    views: '1.284',
  },
  {
    title: 'Catatan lokakarya Git: 31 peserta, 9 konflik merge',
    author: 'Rizky Adhitama',
    date: '24 Okt 2026',
    tag: 'Lokakarya',
    status: 'Review',
    views: '—',
  },
  {
    title: 'Rekap studi banding ke Himpunan Teknik Elektro',
    author: 'Salsabila Putri',
    date: '19 Okt 2026',
    tag: 'Organisasi',
    status: 'Draft',
    views: '—',
  },
  {
    title: 'Panduan penulisan abstrak untuk simposium internal',
    author: 'Bagas Nurwanto',
    date: '16 Okt 2026',
    tag: 'Akademik',
    status: 'Published',
    views: '842',
  },
]

export const events = [
  { title: 'Workshop Git Lanjutan', date: '8 Nov', seats: '38/40 terisi', room: 'Lab 3.2' },
  { title: 'Open recruitment pengurus', date: '14 Nov', seats: 'Berkas dibuka', room: 'Daring' },
  { title: 'Review portofolio magang', date: '21 Nov', seats: '12/20 terisi', room: 'Ruang 2.1' },
]

export const navGroups = [
  {
    label: 'Ringkasan',
    items: [{ id: 'overview', name: 'Ikhtisar', icon: 'overview' }],
  },
  {
    label: 'Konten',
    items: [
      { id: 'members', name: 'Database anggota', icon: 'members', count: '2.840' },
      { id: 'articles', name: 'CMS publikasi', icon: 'articles', count: '148' },
      { id: 'events', name: 'Agenda & acara', icon: 'events' },
      { id: 'repo', name: 'Repositori riset', icon: 'repo' },
    ],
  },
  {
    label: 'Sistem',
    items: [{ id: 'settings', name: 'Konfigurasi sistem', icon: 'settings' }],
  },
]
