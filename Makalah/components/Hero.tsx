import { ArrowDown, CheckCircle } from "@phosphor-icons/react/dist/ssr";
import { Button3D } from "./Button3D";

const colophon = [
  ["Template sumber", ".docx atau .md dari kampus"],
  ["Hasil akhir", "Berkas .docx siap diajukan"],
  ["Biaya", "Rp0, tanpa kartu kredit"],
];

const serif = { fontFamily: '"Times New Roman", Times, serif' } as const;

export function Hero() {
  return (
    <section
      id="atas"
      className="relative overflow-clip pb-20 pt-24 md:pb-24 md:pt-28 lg:pb-0 lg:pt-32"
    >
      <div className="container">
          <div className="lg:max-w-[47%] lg:pb-24">
            <h1 className="rise font-heading text-[clamp(2.4rem,4.6vw,4rem)] font-extrabold leading-[1] tracking-[-0.035em] text-navy">
              Makalah selesai.
              <span
                className="caret-blink ml-1 inline-block h-[0.72em] w-[0.075em] -translate-y-[0.04em] bg-primary-500 align-baseline"
                aria-hidden="true"
              />
              <span className="mt-2 block text-primary-500">
                Format mengikuti kampusmu.
              </span>
            </h1>

            <p
              className="rise mt-7 max-w-[47ch] text-body-lg text-ink-600"
              style={{ animationDelay: "90ms" }}
            >
              Pasang template kampus sekali. Makalahin yang menjaga susunan bab,
              penomoran, sitasi, dan daftar pustaka tetap mengikuti aturan itu
              sepanjang dokumen.
            </p>

            <div
              className="rise mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
              style={{ animationDelay: "170ms" }}
            >
              <Button3D href="#template" size="lg">
                Lihat contoh hasil
              </Button3D>
              <Button3D href="#cara-kerja" variant="quiet" size="lg">
                <ArrowDown size={18} weight="bold" aria-hidden="true" />
                Cara kerjanya
              </Button3D>
            </div>

            <dl
              className="rise mt-11 max-w-[34rem] border-t border-ink-200"
              style={{ animationDelay: "240ms" }}
            >
              {colophon.map(([label, value]) => (
                <div
                  key={label}
                  className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-ink-200 py-3"
                >
                  <dt className="font-body text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-500">
                    {label}
                  </dt>
                  <dd className="font-heading text-body-sm font-semibold text-navy">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
      </div>

          {/* Lembar dokumen: menempel ke tepi kanan dan tepi bawah, jadi
              terbaca sebagai halaman yang masuk ke bingkai, bukan kartu. */}
          <div className="relative mt-14 px-6 sm:px-8 lg:absolute lg:bottom-0 lg:left-1/2 lg:right-0 lg:top-32 lg:mt-0 lg:p-0">
            <figure className="hero-sheet paper relative flex min-h-[27rem] flex-col rounded-2xl px-6 py-8 sm:px-10 sm:py-10 lg:h-full lg:rounded-l-2xl lg:rounded-r-none lg:px-14 lg:py-14 lg:shadow-[-22px_18px_44px_-30px_rgba(1,45,64,0.45)]">
              <div className="flex items-baseline justify-between gap-4 border-b border-ink-200 pb-3">
                <p className="font-body text-[10px] font-semibold uppercase tracking-[0.16em] text-primary-700">
                  Bab I · Pendahuluan
                </p>
                <p className="font-body text-[10px] uppercase tracking-[0.16em] text-ink-500">
                  Halaman 1
                </p>
              </div>

              <p
                style={serif}
                className="mt-8 text-center text-[1.3rem] font-bold leading-[1.32] text-navy sm:text-[1.6rem]"
              >
                Pengaruh Literasi Digital terhadap Minat Baca Mahasiswa
              </p>

              <div
                style={serif}
                className="mt-7 text-[13.5px] leading-[1.9] text-ink-700 sm:text-[14px]"
              >
                <p className="font-bold text-navy">1.1 Latar Belakang</p>
                <p className="mt-2 indent-8 text-justify">
                  Minat baca mahasiswa dipengaruhi kebiasaan mengakses sumber
                  digital{" "}
                  <span className="text-primary-700">(Sugiyono, 2021)</span>.
                  Setiap rujukan baru langsung masuk daftar pustaka dengan gaya
                  yang diwajibkan kampus.
                </p>
                <p className="mt-3 indent-8 text-justify">
                  Susunan bab, penomoran halaman, dan jarak baris mengikuti
                  pedoman kampus yang dipasang di awal, sehingga isi dokumen
                  tidak pernah berselisih dengan formatnya.
                </p>
                <p className="mt-3 indent-8 text-justify">
                  Karena pedoman kampus sudah terbaca sebagai aturan, penulis
                  hanya perlu memutuskan apa yang ingin dikatakan. Sisanya
                  dikerjakan oleh templat.
                </p>
                <p className="mt-4 border-t border-dashed border-ink-200 pl-8 -indent-8 pt-4 text-[13px] leading-[1.85] text-ink-600">
                  Sugiyono. (2021). <i>Metode penelitian kuantitatif</i>.
                  Bandung: Alfabeta.
                </p>
              </div>

              <div className="mt-auto pt-8">
                <div className="flex items-center justify-between gap-4 border-t border-ink-200 pt-4 font-body text-[10px] uppercase tracking-[0.14em] text-ink-500">
                  <span>Margin 4-4-3-3</span>
                  <span className="font-semibold text-navy">1</span>
                  <span className="text-right">
                    Times New Roman 12 · spasi 1,5
                  </span>
                </div>
                <figcaption className="mt-3 flex items-center gap-1.5 font-body text-[10px] text-ink-500">
                  <CheckCircle size={13} weight="bold" aria-hidden="true" />
                  Contoh tampilan, bukan dokumen nyata.
                </figcaption>
              </div>
            </figure>
          </div>
    </section>
  );
}
