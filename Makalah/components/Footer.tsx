import Link from "next/link";

const groups = [
  {
    title: "Produk",
    links: [
      { href: "#tentang", label: "Tentang" },
      { href: "#cara-kerja", label: "Cara kerja" },
      { href: "#fitur", label: "Kapabilitas" },
      { href: "#template", label: "Template" },
    ],
  },
  {
    title: "Informasi",
    links: [
      { href: "#gratis", label: "Biaya" },
      { href: "#tanya", label: "Pertanyaan" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-navy">
      <div className="container py-12 md:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.7fr_0.7fr]">
          <div>
            <Link
              href="#atas"
              className="inline-flex min-h-[44px] items-center gap-2.5 font-heading text-[19px] font-extrabold tracking-[-0.02em] text-white"
            >
              <span
                aria-hidden="true"
                className="grid h-7 w-7 place-items-center rounded-md bg-white/10 text-[13px] font-extrabold text-white ring-1 ring-inset ring-white/25"
              >
                M
              </span>
              Makalahin
            </Link>
            <p className="mt-4 max-w-[42ch] text-body-sm leading-relaxed text-white/75">
              Alat penyusun makalah untuk mahasiswa Indonesia. Format mengikuti
              template kampus, isi tetap milik penulis.
            </p>
            <p className="mt-6 text-body-sm text-white/60">
              Gratis penuh. Tanpa kartu kredit.
            </p>
          </div>

          {groups.map((g) => (
            <nav key={g.title} aria-label={g.title}>
              <h2 className="font-heading text-body-sm font-bold text-white">
                {g.title}
              </h2>
              <ul className="mt-3 space-y-1">
                {g.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="inline-flex min-h-[44px] items-center text-body-sm text-white/70 transition-colors duration-150 hover:text-accent-300"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-caption text-white/60">
            © {new Date().getFullYear()} Makalahin
          </p>
          <p className="text-caption text-white/60">
            Dibuat untuk mahasiswa yang sedang menulis.
          </p>
        </div>
      </div>
    </footer>
  );
}
