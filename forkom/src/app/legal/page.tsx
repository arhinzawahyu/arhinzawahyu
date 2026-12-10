import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ketentuan dan Kebijakan Privasi | FORKOM Informatika",
  description:
    "Ketentuan penggunaan portal dan kebijakan privasi FORKOM Informatika: tidak ada akun, cookie pelacak, atau penyimpanan data aspirasi.",
  robots: { index: true, follow: true },
};

export default function LegalPage() {
  return (
    <div className="bg-canvas">
      <div className="mx-auto w-full max-w-[720px] px-5 pb-24 pt-36 sm:px-8 lg:pt-40">
        <a
          href="/#beranda"
          className="inline-flex min-h-[44px] items-center text-[14px] text-ink-soft underline decoration-hairline underline-offset-4 hover:text-cobalt"
        >
          Kembali ke beranda
        </a>

        <h1 className="mt-6 font-display text-[clamp(1.75rem,4vw,2.5rem)] font-extrabold leading-[1.15] tracking-[-0.025em] text-ink">
          Ketentuan dan kebijakan situs
        </h1>
        <p className="mt-4 text-[16px] leading-[1.7] text-ink-soft">
          Berlaku untuk portal resmi FORKOM Informatika. Halaman ini menjelaskan
          cara situs memperlakukan data pengunjung dan batas penggunaan isinya.
        </p>

        <section id="privasi" aria-labelledby="judul-privasi" className="mt-14">
          <h2
            id="judul-privasi"
            className="font-display text-[22px] font-bold tracking-[-0.015em] text-ink"
          >
            Kebijakan privasi
          </h2>
          <div className="mt-4 space-y-4 text-[16px] leading-[1.7] text-ink">
            <p>
              Portal ini tidak menyediakan akun pengguna dan tidak memasang cookie
              pelacak, iklan, maupun alat analitik pihak ketiga.
            </p>
            <p>
              Formulir aspirasi berjalan sepenuhnya di browser. Isian nama, NIM,
              kategori, dan pesan tidak dikirim ke server, tidak disimpan, dan
              hilang saat halaman ditutup. Tombol kirim hanya menyusun ringkasan
              teks yang dapat Anda salin sendiri.
            </p>
            <p>
              Setelah backend aspirasi aktif, halaman ini akan diperbarui dengan
              rincian pengelola data, masa simpan, dan kanal penghapusan data
              sebelum formulir mulai mengirim isian.
            </p>
            <p>
              Pertanyaan tentang data dapat disampaikan ke sekretariat FORKOM
              Informatika.
            </p>
          </div>
        </section>

        <section id="ketentuan" aria-labelledby="judul-ketentuan" className="mt-14">
          <h2
            id="judul-ketentuan"
            className="font-display text-[22px] font-bold tracking-[-0.015em] text-ink"
          >
            Ketentuan penggunaan
          </h2>
          <div className="mt-4 space-y-4 text-[16px] leading-[1.7] text-ink">
            <p>
              Isi portal mencakup informasi organisasi, agenda program kerja, dan
              struktur divisi FORKOM Informatika. Jadwal dan status program dapat
              berubah mengikuti laporan pelaksanaan pengurus.
            </p>
            <p>
              Nama, logo, dan materi publikasi FORKOM Informatika tidak boleh
              dipakai untuk mengesankan afiliasi atau dukungan resmi tanpa izin
              pengurus.
            </p>
            <p>
              Tautan ke kanal resmi akan diaktifkan setelah alamatnya
              dipublikasikan. Sampai saat itu, kanal ditandai sebagai belum
              dipublikasikan dan tidak dapat diklik.
            </p>
          </div>
        </section>

        <p className="mt-14 border-t border-hairline pt-6 text-[13px] text-ink-soft">
          Terakhir diperbarui 9 Desember 2026.
        </p>
      </div>
    </div>
  );
}
