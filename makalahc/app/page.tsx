import { ArrowDown, List, MagnifyingGlass, PencilSimpleLine } from "@phosphor-icons/react/dist/ssr";
import Motion from "@/components/landing/Motion";

const typed = "Perkembangan teknologi informasi mengubah cara penyusunan karya tulis ilmiah di perguruan tinggi.";

// Deterministic trail layout so server and client markup agree, no Math.random.
const rain = Array.from({ length: 14 }, (_, i) => ({
  left: (i * 7.3 + 3) % 100,
  delay: -(i * 0.83),
  dur: 9 + (i % 4) * 2,
}));

const stages = [
  {
    title: "Kerangka bab disusun lebih dulu",
    body: "Tulis judul dan topik. AI mengusulkan Bab I sampai Bab V beserta subbabnya, mengikuti format kampus. Kamu bisa ubah urutan sebelum satu kata pun ditulis.",
  },
  {
    title: "Isi ditulis per bab, bukan sekaligus",
    body: "Setiap bab ditulis dan diperiksa sendiri. Minta perluas, parafrase, atau proofread lewat chat di samping editor. Hasilnya masuk ke halaman, bukan ke tab lain.",
  },
  {
    title: "Referensi diambil dari Crossref",
    body: "Cari judul atau penulis, pilih yang cocok, dan aplikasi menyusun daftar pustaka APA 7 dari metadata asli. DOI dan nama penulis tidak dikarang model bahasa.",
  },
];

const features = [
  {
    name: "Sitasi yang bisa dicek",
    body: "Setiap referensi datang dari Crossref: DOI, penulis, tahun, dan jurnal asli. Kalau datanya tidak ada, referensi tidak masuk daftar pustaka. Model bahasa tidak diberi tugas mengarang sitasi.",
    sample: "Sari, D. (2023). Otomatisasi penyuntingan naskah. Jurnal Bahasa, 12(2), 145-160.",
  },
  {
    name: "Tulis per bab",
    body: "Hasil AI masuk ke bab yang sedang dibuka, kata demi kata, dan bisa dihentikan kapan saja.",
  },
  {
    name: "Proofread tanpa ubah makna",
    body: "Ejaan, istilah, dan urutan bab diperiksa. Kalimat asli tetap terlihat berdampingan.",
  },
  {
    name: "PDF dan DOCX",
    body: "A4, margin 4-4-3-3 cm, Times New Roman 12 pt, spasi 1,5. Angka margin sama dengan preview di layar.",
  },
];

const nav = [
  ["#alur", "Cara kerja"],
  ["#fitur", "Yang dikerjakan"],
  ["#format", "Format"],
] as const;

const TrimMarks = () => (
  <span aria-hidden className="crop-marks absolute inset-0">
    <i />
    <i />
    <i />
    <i />
  </span>
);

export default function Landing() {
  return (
    <main className="overflow-x-clip">
      <Motion />

      <header data-running-head className="running-head sticky top-0 z-40 border-b border-line">
        <nav className="mx-auto flex max-w-[76rem] items-center justify-between gap-4 px-5 py-3">
          <a href="#atas" className="flex items-baseline gap-2.5">
            <span className="font-display text-[19px] leading-none tracking-tight text-fg">Makalahin</span>
            <span className="label hidden text-[9px] text-fg-muted sm:inline">pratinjau</span>
          </a>

          <div className="label hidden items-center gap-7 text-fg-muted md:flex">
            {nav.map(([href, text]) => (
              <a key={href} href={href} data-nav className="navlink hover:text-fg">
                {text}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <a href="#mulai" className="btn3d btn3d-sm">
              Masuk
            </a>

            <details data-menu className="relative md:hidden">
              <summary className="flex cursor-pointer list-none items-center border border-rule p-2.5 text-fg [&::-webkit-details-marker]:hidden">
                <List size={17} weight="fill" aria-hidden />
                <span className="sr-only">Daftar bagian</span>
              </summary>
              <div className="absolute right-0 top-full mt-2 w-52 border border-line bg-surface p-1">
                {nav.map(([href, text]) => (
                  <a key={href} href={href} data-nav className="label block px-3 py-2.5 text-fg-muted hover:text-fg">
                    {text}
                  </a>
                ))}
              </div>
            </details>
          </div>
        </nav>
        <span data-progress aria-hidden className="absolute inset-x-0 -bottom-px h-px origin-left scale-x-0 bg-fg" />
      </header>

      <section id="atas" className="pattern-glow relative isolate overflow-hidden border-b border-line bg-night">
        <div className="pattern-rain" data-parallax="-0.15" aria-hidden>
          {rain.map((r, i) => (
            <span
              key={i}
              style={{ left: `${r.left}%`, animationDelay: `${r.delay}s`, animationDuration: `${r.dur}s` }}
            />
          ))}
        </div>

        <div className="mx-auto grid max-w-[76rem] items-center gap-16 px-5 py-20 md:grid-cols-[1.02fr_0.98fr] md:gap-12 md:py-24">
          <div>
            <p data-hero className="label text-fg-muted">
              Alat menulis makalah
            </p>
            <h1
              data-hero
              className="mt-7 font-display text-[clamp(2.9rem,6.6vw,5.6rem)] leading-[0.92] tracking-[-0.03em] text-fg"
            >
              Makalah rapi,
              <br />
              tanpa{" "}
              <em className="relative italic">
                <span
                  aria-hidden
                  className="absolute inset-x-[-0.03em] bottom-[-0.02em] h-[0.085em] -rotate-[0.6deg] bg-hi"
                />
                begadang
              </em>
              .
            </h1>
            <p data-hero className="mt-7 max-w-[44ch] text-[1.0625rem] leading-[1.65] text-fg-muted">
              Kerangka bab, isi per bab, referensi dari Crossref, lalu ekspor PDF dan DOCX dengan format kampus. AI
              menulis bersama kamu, bukan menggantikan penilaianmu.
            </p>
            <div data-hero className="mt-9 flex flex-wrap items-center gap-7">
              <a href="#format" className="btn3d">
                Lihat contoh format
                <ArrowDown size={17} weight="fill" aria-hidden />
              </a>
              <a
                href="#alur"
                className="border-b border-rule pb-0.5 text-sm text-fg transition-colors hover:border-fg"
              >
                Ikuti alur kerjanya
              </a>
            </div>
          </div>

          <figure data-parallax="-0.1" className="relative w-full">
            <div className="relative mx-auto flex w-full max-w-[20rem] items-stretch gap-3 md:ml-auto md:mr-0">
              <div aria-hidden className="relative w-2.5 shrink-0">
                <span className="ruler absolute inset-0" />
                <span className="label absolute right-full top-0 mr-1.5 -translate-y-1/2 text-[8px] text-muted">
                  0
                </span>
                <span className="label absolute bottom-0 right-full mr-1.5 translate-y-1/2 text-[8px] text-muted">
                  297
                </span>
              </div>

              <div className="relative flex-1">
                <TrimMarks />
                <div className="sheet relative aspect-[1/1.414] font-paper text-deep">
                  <div className="absolute inset-[8%_7%_6%] flex flex-col">
                    <div className="flex items-baseline justify-between border-b border-[rgba(22,49,114,0.14)] pb-2">
                      <span className="label text-[8px] tracking-[0.2em] text-muted">Contoh tampilan</span>
                      <span className="font-mono text-[9px] text-muted">hal. 1</span>
                    </div>

                    <p className="mt-6 text-center text-[11px] font-bold leading-tight tracking-[0.09em]">BAB I</p>
                    <p className="text-center text-[11px] font-bold leading-tight tracking-[0.09em]">PENDAHULUAN</p>

                    <p className="mt-5 text-[10px] font-bold">1.1 Latar Belakang</p>
                    <p data-typing className="caret mt-1.5 text-[10.5px] leading-[1.95] [text-indent:16px]">
                      {typed}
                    </p>
                    <p className="mt-2.5 text-[10.5px] leading-[1.95] [text-indent:16px]">
                      Temuan ini sejalan dengan penelitian (Sari, 2023)
                      <sup className="text-[7px]">1</sup> yang menekankan peran otomatisasi pada tahap penyuntingan
                      naskah.
                    </p>

                    <div className="mt-auto border-t border-[rgba(22,49,114,0.14)] pt-2">
                      <p className="text-[8.5px] leading-[1.6] text-muted">
                        <sup>1</sup> Metadata dan DOI diverifikasi di Crossref, bukan disusun model bahasa.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <figcaption className="label mx-auto mt-6 max-w-[20rem] text-fg-muted md:ml-auto md:mr-0 md:text-right">
              Galley proof, bukan makalah nyata
            </figcaption>
          </figure>
        </div>
      </section>

      <section id="alur" className="bg-surface">
        <div className="mx-auto grid max-w-[76rem] gap-16 px-5 py-24 md:grid-cols-[1fr_22rem] md:gap-20 md:py-28">
          <div>
            <div className="flex items-baseline justify-between gap-6 border-b border-line pb-2">
              <p className="label text-fg-muted">Cara kerja</p>
              <p className="label text-fg-muted">hal. 02</p>
            </div>
            <h2 className="mt-8 max-w-[20ch] font-display text-[clamp(2rem,4.2vw,3.1rem)] leading-[1.02] tracking-[-0.02em] text-fg">
              Tiga tahap, satu halaman.
            </h2>
            <ol className="mt-10 border-t border-line" data-steps>
              {stages.map((s, i) => (
                <li key={s.title} data-step={i} className="border-t border-line py-7">
                  <div className="flex gap-5">
                    <span className="label mt-1.5 shrink-0 text-fg-muted">{`0${i + 1}`}</span>
                    <div>
                      <h3 className="font-display text-[1.4rem] leading-snug text-fg">{s.title}</h3>
                      <p className="mt-2 max-w-[40ch] text-[15px] leading-[1.65] text-fg-muted">{s.body}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="md:sticky md:top-24 md:self-start">
            <div className="mx-auto flex w-full max-w-[21rem] items-stretch gap-3">
              <div aria-hidden className="relative w-2.5 shrink-0">
                <span className="ruler absolute inset-0" />
                <span className="label absolute right-full top-0 mr-1.5 -translate-y-1/2 text-[8px] text-muted">
                  0
                </span>
                <span className="label absolute bottom-0 right-full mr-1.5 translate-y-1/2 text-[8px] text-muted">
                  297
                </span>
              </div>

              <div className="relative flex-1">
                <TrimMarks />
                <div data-visuals className="sheet pattern-grid-tight relative aspect-[1/1.414] overflow-hidden">
                <div data-visual="outline">
                  <p className="label text-[9px] text-muted">Tahap 01, kerangka</p>
                  <ul className="mt-4 space-y-2 font-paper text-[13px] text-deep">
                    {[
                      "Bab I Pendahuluan",
                      "Bab II Tinjauan Pustaka",
                      "Bab III Metode Penelitian",
                      "Bab IV Hasil dan Pembahasan",
                      "Bab V Kesimpulan",
                    ].map((b) => (
                      <li key={b} className="flex items-baseline gap-3 border-b border-[rgba(22,49,114,0.1)] pb-2">
                        <span className="font-mono text-[9px] text-muted" aria-hidden>
                          &#9679;
                        </span>
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>

                <div data-visual="write">
                  <p className="label text-[9px] text-muted">Tahap 02, isi</p>
                  <p className="mt-4 font-paper text-[12.5px] leading-[1.95] text-deep">
                    Hasil pengujian menunjukkan peningkatan efisiensi dibanding metode sebelumnya. Temuan ini sejalan
                    dengan penelitian <strong>(Sari, 2023)</strong> yang menekankan peran otomatisasi pada tahap
                    penyuntingan.
                  </p>
                  <p className="mt-4 inline-flex items-center gap-2 border border-[rgba(22,49,114,0.14)] px-2.5 py-1.5 font-mono text-[10px] text-deep">
                    <PencilSimpleLine size={12} weight="fill" aria-hidden />
                    AI melanjutkan paragraf
                  </p>
                </div>

                <div data-visual="cite">
                  <p className="label text-[9px] text-muted">Tahap 03, daftar pustaka</p>
                  <ul className="mt-4 space-y-3 font-paper text-[11.5px] leading-[1.7] text-deep">
                    <li className="[text-indent:-14px] pl-[14px]">
                      Sari, D. (2023). Otomatisasi penyuntingan naskah. <em>Jurnal Bahasa</em>, 12(2), 145-160.
                    </li>
                    <li className="[text-indent:-14px] pl-[14px]">
                      Pratama, R., &amp; Lestari, N. (2021). <em>Metode penelitian sosial</em>. Pustaka Nusa.
                    </li>
                  </ul>
                  <p className="mt-4 inline-flex items-center gap-2 border border-[rgba(22,49,114,0.14)] px-2.5 py-1.5 font-mono text-[10px] text-deep">
                    <MagnifyingGlass size={12} weight="fill" aria-hidden />
                    Metadata dari Crossref
                  </p>
                </div>

                <div aria-hidden className="absolute inset-x-5 bottom-3 flex items-baseline justify-between border-t border-[rgba(22,49,114,0.1)] pt-2 font-mono text-[9px] text-muted">
                  <span>Contoh tampilan</span>
                  <span>hal. 1</span>
                </div>
                </div>
              </div>
            </div>
            <p className="label mt-6 text-center text-fg-muted">Pratinjau berubah mengikuti tahap</p>
          </div>
        </div>
      </section>

      <section id="fitur" className="border-t border-line bg-surface">
        <div className="mx-auto max-w-[76rem] px-5 py-24 md:py-28">
          <div data-reveal className="flex items-baseline justify-between gap-6 border-b border-line pb-2">
            <p className="label text-fg-muted">Yang dikerjakan</p>
            <p className="label text-fg-muted">hal. 03</p>
          </div>
          <h2
            data-reveal
            className="mt-8 max-w-[26ch] font-display text-[clamp(2rem,4.2vw,3.1rem)] leading-[1.02] tracking-[-0.02em] text-fg"
          >
            Yang benar-benar membantu, bukan hiasan.
          </h2>

          <dl className="mt-12 border-t border-line">
            {features.map((f, i) => (
              <div
                key={f.name}
                data-reveal
                className="grid gap-2 border-b border-line py-7 md:grid-cols-[16rem_1fr] md:gap-12"
              >
                <dt className="flex items-baseline gap-3">
                  <span className="label shrink-0 text-fg-muted">{`0${i + 1}`}</span>
                  <span className="font-display text-[1.2rem] leading-snug text-fg">{f.name}</span>
                </dt>
                <dd className="max-w-[62ch] text-[15px] leading-[1.7] text-fg-muted">
                  {f.body}
                  {f.sample && (
                    <span className="mt-4 block border-l border-rule pl-4 font-paper text-[13px] leading-[1.8] text-deep">
                      {f.sample}
                    </span>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="format" className="border-t border-line bg-night">
        <div className="mx-auto grid max-w-[76rem] items-center gap-14 px-5 py-24 md:grid-cols-[1fr_23rem] md:gap-24 md:py-28">
          <div>
            <p data-reveal className="label text-fg-muted">Format kampus</p>
            <h2
              data-reveal
              className="mt-4 max-w-[18ch] font-display text-[clamp(2rem,4.2vw,3.1rem)] leading-[1.02] tracking-[-0.02em] text-fg"
            >
              Sudah dihitung sampai milimeter.
            </h2>
            <p data-reveal className="mt-5 max-w-[46ch] text-[15px] leading-[1.7] text-fg-muted">
              Kamu tidak perlu menata margin satu per satu. Tampilan di layar memakai angka yang sama dengan hasil
              ekspor.
            </p>

            <dl data-reveal className="mt-10 max-w-[30rem] border-t border-rule">
              {[
                ["Kertas", "A4, 210 x 297 mm"],
                ["Margin", "atas 4, kiri 4, bawah 3, kanan 3 cm"],
                ["Font isi", "Times New Roman 12 pt"],
                ["Spasi", "1,5, indentasi 1,25 cm"],
                ["Penomoran", "Bab I sampai V, subbab 1.1"],
                ["Daftar pustaka", "APA 7, baris menggantung"],
              ].map(([k, v]) => (
                <div key={k} className="flex items-baseline justify-between gap-6 border-b border-line py-3">
                  <dt className="label shrink-0 text-fg-muted">{k}</dt>
                  <dd className="text-right font-mono text-[12.5px] text-fg">{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div data-reveal className="w-full">
            <div data-parallax="0.08" className="mx-auto flex w-full max-w-[22rem] items-stretch gap-3">
              <div aria-hidden className="relative w-2.5 shrink-0">
                <span className="ruler absolute inset-0" />
                <span className="label absolute right-full top-0 mr-1.5 -translate-y-1/2 text-[8px] text-muted">
                  0
                </span>
                <span className="label absolute bottom-0 right-full mr-1.5 translate-y-1/2 text-[8px] text-muted">
                  297
                </span>
              </div>

              <div className="relative flex-1">
                <TrimMarks />
                <div className="sheet relative aspect-[1/1.414] font-paper text-deep">
                  <div className="absolute inset-[13.5%_14.3%_10.1%_19%]" aria-hidden>
                    <p className="text-center text-[10px] font-bold leading-tight">BAB I</p>
                    <p className="text-center text-[10px] font-bold leading-tight">PENDAHULUAN</p>
                    <p className="mt-3.5 text-[7.5px] font-bold">1.1 Latar Belakang</p>
                    <p className="mt-1 text-[7.5px] leading-[1.9] [text-indent:13px]">
                      Perkembangan teknologi informasi mendorong perubahan cara penyusunan karya tulis ilmiah di
                      lingkungan perguruan tinggi. Proses yang semula manual kini dibantu perangkat lunak.
                    </p>
                    <p className="mt-1 text-[7.5px] leading-[1.9] [text-indent:13px]">
                      Temuan ini sejalan dengan penelitian (Sari, 2023) yang menekankan peran otomatisasi pada tahap
                      penyuntingan naskah.
                    </p>
                    <p className="mt-3 text-[7.5px] font-bold">1.2 Rumusan Masalah</p>
                    <p className="mt-1 text-[7.5px] leading-[1.9] [text-indent:13px]">
                      Bagaimana perangkat lunak membantu penyusunan makalah tanpa mengubah kaidah penulisan ilmiah?
                    </p>
                    <p className="mt-3 text-[7.5px] font-bold">1.3 Tujuan</p>
                    <p className="mt-1 text-[7.5px] leading-[1.9] [text-indent:13px]">
                      Menjelaskan alur penyusunan makalah dan format keluarannya.
                    </p>
                  </div>

                  {/* Guide lines sit exactly on the 4-4-3-3 cm boundaries, so the
                      numbers in the list beside this sheet are provable here. */}
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-[13.5%_14.3%_10.1%_19%] border border-dashed border-fg/30"
                  />
                  <span aria-hidden className="absolute left-[4.5%] top-1/2 -translate-y-1/2 -rotate-90 text-[7px] tracking-[0.14em] text-muted">
                    4 cm
                  </span>
                  <span aria-hidden className="absolute right-[3%] top-1/2 -translate-y-1/2 rotate-90 text-[7px] tracking-[0.14em] text-muted">
                    3 cm
                  </span>
                  <span aria-hidden className="absolute left-1/2 top-[6.5%] -translate-x-1/2 text-[7px] tracking-[0.14em] text-muted">
                    4 cm
                  </span>
                  <span aria-hidden className="absolute bottom-[4.5%] left-1/2 -translate-x-1/2 text-[7px] tracking-[0.14em] text-muted">
                    3 cm
                  </span>
                </div>
              </div>
            </div>
            <p className="label mt-8 text-center text-fg-muted">A4, 210 x 297 mm</p>
          </div>
        </div>
      </section>

      <section id="mulai" className="pattern-glow pattern-grid border-t border-line bg-night">
        <div className="mx-auto max-w-[44rem] px-5 py-28 text-center md:py-32">
          <h2
            data-reveal
            className="font-display text-[clamp(2.2rem,5vw,3.6rem)] leading-[1.0] tracking-[-0.025em] text-fg"
          >
            Mulai dari satu judul.
          </h2>
          <p data-reveal className="mx-auto mt-5 max-w-[38ch] text-[15px] leading-[1.7] text-fg-muted">
            Akun Google dan editor belum dibuka. Tinggalkan alamat email kalau ingin dihubungi saat siap dipakai.
          </p>
          <form
            data-reveal
            action="mailto:"
            method="post"
            encType="text/plain"
            className="mx-auto mt-9 flex max-w-[27rem] flex-col gap-3 sm:flex-row sm:items-end"
          >
            <div className="flex-1">
              <label htmlFor="email" className="label block text-left text-fg-muted">
                Alamat email
              </label>
              <input
                id="email"
                type="email"
                name="email"
                required
                placeholder="nama@kampus.ac.id"
                className="mt-2 w-full border-0 border-b border-rule bg-transparent px-0.5 py-2.5 font-mono text-[14px] text-fg placeholder:text-fg-muted/70 focus:border-fg focus:outline-none"
              />
            </div>
            <button type="submit" className="btn3d shrink-0">
              Kirim email
            </button>
          </form>
          <p data-reveal className="mt-5 text-[12.5px] leading-relaxed text-fg-muted">
            Formulir membuka aplikasi email di perangkatmu. Belum ada pengiriman otomatis.
          </p>
        </div>
      </section>

      <footer className="border-t border-line bg-surface">
        <div className="mx-auto flex max-w-[76rem] flex-col items-center justify-between gap-3 px-5 py-7">
          <p className="label text-fg-muted">Makalahin, masih dalam pengembangan</p>
          <p className="label text-fg-muted">Pola latar uiverse.io (MIT), sitasi Crossref</p>
        </div>
      </footer>
    </main>
  );
}
