export interface KanalResmi {
  label: string;
  keterangan: string;
  href: string | null;
}

/**
 * Kanal resmi sengaja null sampai admin mengisi alamat sungguhan.
 * Footer menampilkannya sebagai label pending, bukan tautan mati.
 */
export const kanalResmi: KanalResmi[] = [
  { label: "Instagram", keterangan: "Akun resmi FORKOM Informatika", href: null },
  { label: "GitHub Organisasi", keterangan: "Repositori bahan belajar dan proyek divisi", href: null },
  { label: "Email Sekretariat", keterangan: "Korespondensi resmi organisasi", href: null },
];

export const alamatSekretariat =
  "Ruang Sekretariat FORKOM Informatika, Gedung Program Studi Informatika";
