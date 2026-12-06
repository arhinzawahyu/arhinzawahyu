export const period = 'Oktober 2026'

export const metrics = [
  { key: 'members', label: 'Total anggota aktif', value: '1.420', delta: '+86', vs: 'vs September', note: '31 bergabung, 9 nonaktif' },
  { key: 'pubs', label: 'Publikasi draf & terbit', value: '96', delta: '+18', vs: 'vs September', note: '12 draf, 4 menunggu tinjauan' },
  { key: 'events', label: 'Acara & partisipan', value: '1.240', delta: '+210', vs: 'vs September', note: '6 acara, 2 lokakarya' },
  { key: 'uptime', label: 'Status server', value: '99,9%', delta: 'stabil', vs: '30 hari', note: 'Satu insiden, 8 menit' },
]

export const growth = [912, 968, 1004, 1031, 1088, 1126, 1170, 1194, 1238, 1290, 1334, 1420]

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
    excerpt:
      'Tiga alumni menceritakan bagian dasar yang masih mereka pakai setiap hari di pekerjaan, dari antrean tugas sampai pembacaan log.',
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
      { id: 'members', name: 'Data anggota', icon: 'members', count: '1.420' },
      { id: 'articles', name: 'Berita & publikasi', icon: 'articles', count: '96' },
      { id: 'events', name: 'Agenda & acara', icon: 'events' },
      { id: 'repo', name: 'Repositori ilmiah', icon: 'repo' },
    ],
  },
  {
    label: 'Sistem',
    items: [{ id: 'settings', name: 'Pengaturan sistem', icon: 'settings' }],
  },
]
