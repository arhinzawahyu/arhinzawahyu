export const period = 'Oktober 2026'

export const metrics = [
  { key: 'members', label: 'Anggota aktif', value: '428', delta: '+12', vs: 'vs September', note: '31 bergabung, 19 nonaktif' },
  { key: 'articles', label: 'Artikel terbit', value: '96', delta: '+8', vs: 'vs September', note: '4 menunggu tinjauan' },
  { key: 'attendees', label: 'Peserta acara', value: '1.240', delta: '+210', vs: 'vs September', note: '6 acara, 2 workshop' },
  { key: 'uptime', label: 'Uptime layanan', value: '99,98%', delta: '0,00', vs: 'vs September', note: '8 menit henti, 1 insiden' },
]

export const growth = [
  268, 286, 279, 302, 318, 311, 336, 349, 344, 372, 395, 428,
]

export const activities = [
  { actor: 'Nadia Prameswari', initials: 'NP', action: 'menerbitkan artikel', target: 'Panduan magang semester gasal', time: '12 menit lalu', kind: 'Artikel' },
  { actor: 'Rizky Adhitama', initials: 'RA', action: 'menambahkan 24 anggota', target: 'Angkatan 2025', time: '1 jam lalu', kind: 'Anggota' },
  { actor: 'Salsabila Putri', initials: 'SP', action: 'membuka pendaftaran', target: 'Workshop Git Lanjutan', time: '3 jam lalu', kind: 'Acara' },
  { actor: 'Bagas Nurwanto', initials: 'BN', action: 'memperbarui', target: 'Repositori Algoritma Dasar', time: 'Kemarin, 16:40', kind: 'Repositori' },
  { actor: 'Yohana Sinaga', initials: 'YS', action: 'meninjau', target: 'Laporan keuangan September', time: 'Kemarin, 11:02', kind: 'Divisi' },
]

export const articles = [
  {
    title: 'Kenapa struktur data tetap relevan setelah framework berganti',
    author: 'Nadia Prameswari',
    date: '28 Okt 2026',
    tag: 'Kurikulum',
    read: '7 menit',
    excerpt:
      'Tiga alumni menceritakan bagian dasar yang masih mereka pakai setiap hari di pekerjaan, dari antrean tugas sampai pembacaan log.',
    featured: true,
  },
  {
    title: 'Catatan lokakarya Git: 31 peserta, 9 konflik merge',
    author: 'Rizky Adhitama',
    date: '24 Okt 2026',
    tag: 'Lokakarya',
    read: '4 menit',
  },
  {
    title: 'Rekap studi banding ke Himpunan Teknik Elektro',
    author: 'Salsabila Putri',
    date: '19 Okt 2026',
    tag: 'Organisasi',
    read: '5 menit',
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
    items: [{ id: 'overview', name: 'Ikhtisar', icon: 'layout-dashboard' }],
  },
  {
    label: 'Konten',
    items: [
      { id: 'members', name: 'Direktori anggota', icon: 'users', count: '428' },
      { id: 'articles', name: 'Berita & artikel', icon: 'news', count: '96' },
      { id: 'events', name: 'Acara & lokakarya', icon: 'calendar-event' },
      { id: 'repo', name: 'Repositori', icon: 'book-2' },
    ],
  },
  {
    label: 'Sistem',
    items: [{ id: 'settings', name: 'Pengaturan', icon: 'settings' }],
  },
]
