import { ArrowDown } from "@phosphor-icons/react/dist/ssr";
import { Button3D } from "./Button3D";

const colophon = [
  ["Template sumber", ".docx atau .md dari kampus"],
  ["Hasil akhir", "Berkas .docx siap diajukan"],
  ["Biaya", "Rp0, tanpa kartu kredit"],
];

export function Hero() {
  return (
    <section
      id="atas"
      className="relative isolate overflow-clip pb-20 pt-24 md:pb-32 md:pt-32"
    >
      <div className="hero-wash" aria-hidden="true" />
      <div className="container grid items-center gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] lg:gap-16">
        <div>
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

        {/* Ilustrasi tanpa latar: garis dokumen saja, jadi ia duduk di kertas
            yang sama dengan halaman, bukan di dalam kartu. */}
        <img
          src="/hero.svg"
          alt="Ilustrasi halaman makalah dengan penanda bab dan daftar pustaka yang tersusun"
          width={607}
          height={826}
          className="rise mx-auto w-full max-w-[24rem] lg:max-w-none"
          style={{ animationDelay: "120ms" }}
        />
      </div>
    </section>
  );
}
