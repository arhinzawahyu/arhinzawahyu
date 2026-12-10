import Image from "next/image";
import { alamatSekretariat, kanalResmi } from "@/data/siteConfig";

const navigasi = [
  { label: "Beranda", href: "/#beranda" },
  { label: "Visi dan Misi", href: "/#visi-misi" },
  { label: "Program Kerja", href: "/#program-kerja" },
  { label: "Divisi", href: "/#divisi" },
  { label: "Aspirasi", href: "/#aspirasi" },
];

export function Footer() {
  return (
    <footer className="bg-navy py-14 text-white">
      <div className="mx-auto grid w-full max-w-[1180px] grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-10">
        <div className="lg:col-span-5">
          <div className="flex items-center gap-3">
            <Image
              src="/images/logo-forkom.svg"
              alt="Logo Forum Komunikasi Mahasiswa Informatika"
              width={40}
              height={40}
              className="h-10 w-10 object-contain"
            />
            <span className="flex flex-col leading-none">
              <span className="font-display text-[15px] font-extrabold tracking-[-0.02em] text-white">
                FORKOM
              </span>
              <span className="mt-1 font-mono text-[10px] tracking-[0.14em] text-white/60">
                INFORMATIKA
              </span>
            </span>
          </div>
          <p className="mt-5 max-w-[40ch] text-[14px] leading-[1.7] text-slate-300">
            Forum Komunikasi Mahasiswa Informatika. Wadah koordinasi, riset, dan
            advokasi akademik mahasiswa Program Studi Informatika.
          </p>
          <p className="mt-4 max-w-[38ch] text-[13px] leading-[1.6] text-slate-400">
            {alamatSekretariat}
          </p>
        </div>

        <nav aria-label="Navigasi footer" className="lg:col-span-3">
          <p className="text-[12px] font-medium text-white/65">Halaman</p>
          <ul className="mt-3">
            {navigasi.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="inline-flex min-h-[44px] min-w-[44px] items-center pr-3 text-[14px] text-slate-300 transition-colors hover:text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-4">
          <p className="text-[12px] font-medium text-white/65">Kanal resmi</p>
          <ul className="mt-3 space-y-3">
            {kanalResmi.map((kanal) => (
              <li key={kanal.label} className="text-[14px] leading-[1.6] text-slate-300">
                <span className="block text-white">{kanal.label}</span>
                {kanal.href ? (
                  <a
                    href={kanal.href}
                    className="inline-flex min-h-[44px] items-center break-all text-electric underline decoration-electric/40 underline-offset-4 hover:decoration-electric"
                  >
                    {kanal.keterangan}
                  </a>
                ) : (
                  <span className="text-slate-400">
                    {kanal.keterangan}, alamat belum dipublikasikan
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-12 flex w-full max-w-[1180px] flex-col gap-4 border-t border-white/12 px-5 pt-6 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
        <p className="text-[12px] text-white/65">
          {"\u00A9"} 2026 FORKOM Informatika. Seluruh program kerja dicatat pada
          laporan periode.
        </p>
        <ul className="flex flex-wrap items-center gap-5">
          <li>
            <a
              href="/legal#privasi"
              className="inline-flex min-h-[44px] items-center text-[12px] text-white/65 underline decoration-white/25 underline-offset-4 hover:text-white hover:decoration-white"
            >
              Kebijakan privasi
            </a>
          </li>
          <li>
            <a
              href="/legal#ketentuan"
              className="inline-flex min-h-[44px] items-center text-[12px] text-white/65 underline decoration-white/25 underline-offset-4 hover:text-white hover:decoration-white"
            >
              Ketentuan penggunaan
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
