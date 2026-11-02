import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "./Reveal";

const problems = [
  {
    title: "Margin dan penomoran diatur tangan",
    body: "Setiap kampus punya aturan sendiri: 4-4-3-3, spasi 1,5, penomoran bertingkat. Satu angka meleset, dokumen dikembalikan.",
  },
  {
    title: "Isi dan format berselisih",
    body: "Menyalin contoh dari kakak tingkat membuat dokumen baru mewarisi kesalahan lama, tanpa ada yang tahu bagian mana yang salah.",
  },
  {
    title: "Daftar pustaka disusun ulang",
    body: "Setiap kutipan baru berarti mengurutkan ulang daftar pustaka, memeriksa gaya, dan memastikan semua rujukan benar-benar dipakai.",
  },
];

const principles = [
  {
    title: "Format adalah kerja sistem",
    body: "Aturan kampus dijalankan mesin, bukan dihafal mahasiswa.",
  },
  {
    title: "Gratis berarti gratis",
    body: "Tidak ada kunci di balik dokumen yang sudah kamu tulis.",
  },
  {
    title: "AI membantu, bukan menggantikan",
    body: "Saran boleh ditolak. Isi dan tanggung jawab tetap milik penulis.",
  },
  {
    title: "Hasil terbuka di alat yang sudah dipakai",
    body: "Berkas akhir dibuka di Word tanpa memperbaiki format manual.",
  },
];

export function About() {
  return (
    <section
      id="tentang"
      className="scroll-mt-24 border-t border-ink-200 py-20 md:py-32"
    >
      <div className="container">
        <Reveal className="max-w-[54rem]">
          <h2 className="font-heading text-heading-lg leading-[1.15] text-navy md:text-[2.75rem]">
            Makalahin menyusun dokumen dari aturan kampus itu sendiri.
          </h2>
          <p className="mt-5 max-w-[64ch] text-body-lg text-ink-600">
            Template kampus menjadi sumber kebenaran, bukan contoh yang disalin
            manual. Kami membaca berkas yang kamu punya, lalu menjalankan
            aturannya pada setiap bagian naskah.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
          <Reveal className="self-start lg:sticky lg:top-28">
            <div className="rounded-2xl bg-navy p-7 md:p-9">
              <p className="font-heading text-[1.75rem] font-bold leading-[1.25] tracking-[-0.015em] text-white md:text-[2rem]">
                Format adalah pekerjaan sistem, bukan hafalan mahasiswa.
              </p>
              <p className="mt-5 text-body-md leading-relaxed text-white/75">
                Karena itu Makalahin tidak menyediakan contoh dokumen untuk
                ditiru. Sistem membaca template, menyimpan aturannya, lalu
                menerapkannya berulang.
              </p>
              <a
                href="#cara-kerja"
                className="mt-7 inline-flex min-h-[44px] items-center gap-2 border-b border-white/30 text-body-sm font-semibold text-white transition-colors hover:border-accent-300 hover:text-accent-300"
              >
                Lihat alurnya
                <ArrowRight size={16} weight="bold" aria-hidden="true" />
              </a>
            </div>
          </Reveal>

          <div>
            <h3 className="font-heading text-heading-sm font-bold text-navy">
              Tiga hal yang paling sering memakan waktu
            </h3>
            <ul className="mt-6 border-t border-ink-200">
              {problems.map((p, i) => (
                <Reveal as="li" key={p.title} delay={i * 0.06}>
                  <div className="grid gap-2 border-b border-ink-200 py-6 sm:grid-cols-[auto_1fr] sm:gap-6">
                    <span
                      aria-hidden="true"
                      className="font-display text-[1.5rem] font-bold leading-none text-primary-300"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <p className="font-heading text-body-lg font-semibold text-navy">
                        {p.title}
                      </p>
                      <p className="mt-1.5 max-w-[58ch] text-body-md text-ink-600">
                        {p.body}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 grid gap-x-12 gap-y-8 border-t border-ink-200 pt-10 sm:grid-cols-2">
          {principles.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.05}>
              <p className="font-heading text-body-lg font-bold text-navy">
                {p.title}
              </p>
              <p className="mt-1 max-w-[46ch] text-body-md text-ink-600">
                {p.body}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
