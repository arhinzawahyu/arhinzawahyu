import {
  BookOpenText,
  ChatCircleDots,
  FileDoc,
  CheckCircle,
} from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "./Reveal";

const secondary = [
  {
    icon: ChatCircleDots,
    title: "Bantuan AI yang menyebut sumber",
    body: "AI menyunting kalimat dan menyarankan rujukan. Setiap saran menyebut sumbernya, dan tetap bisa kamu tolak.",
  },
  {
    icon: FileDoc,
    title: "Ekspor .docx tanpa merapikan ulang",
    body: "Berkas akhir terbuka di Word dengan margin, penomoran, dan gaya huruf yang konsisten dengan template.",
  },
];

export function Features() {
  return (
    <section id="fitur" className="scroll-mt-24 border-t border-ink-200 py-20 md:py-32">
      <div className="container">
        <Reveal className="max-w-[58rem]">
          <h2 className="font-heading text-heading-lg leading-[1.15] text-navy md:text-[2.75rem]">
            Tiga kapabilitas yang menutup celah antara isi dan format.
          </h2>
          <p className="mt-5 max-w-[62ch] text-body-lg text-ink-600">
            Semuanya bekerja dari template yang sama, sehingga aturan tidak
            pernah terpisah dari naskah.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-[1.12fr_0.88fr] lg:gap-16">
          <Reveal>
            <div className="flex items-center gap-3">
              <BookOpenText
                size={24}
                weight="bold"
                className="text-primary-500"
                aria-hidden="true"
              />
              <h3 className="font-heading text-heading-md font-bold text-navy">
                Sitasi otomatis
              </h3>
            </div>
            <p className="mt-3 max-w-[54ch] text-body-lg text-ink-600">
              Tempel DOI, judul, atau tautan jurnal. Daftar pustaka mengikuti
              aturan kampus secara otomatis, termasuk urutan dan gaya
              penulisannya.
            </p>

            <div className="e1 mt-7 rounded-xl border border-ink-200 bg-ink-50/70 p-5 sm:p-6">
              <p className="font-body text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-500">
                Yang kamu tempel
              </p>
              <p className="mt-2 border-l border-ink-300 pl-3 font-body text-body-sm text-ink-700">
                10.47191/ijsshr/v5-i3-18
              </p>

              <p className="mt-6 font-body text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-500">
                Yang muncul di daftar pustaka
              </p>
              <p className="mt-2 font-body text-body-sm leading-relaxed text-ink-700">
                Pratama, R. (2022). Literasi digital dan minat baca.{" "}
                <em>Jurnal Ilmu Sosial</em>, 5(3), 118–130.
              </p>

              <div className="mt-5 flex items-center gap-2 border-t border-ink-200 pt-4">
                <CheckCircle
                  size={18}
                  weight="bold"
                  className="text-success-700"
                  aria-hidden="true"
                />
                <p className="font-body text-body-sm text-ink-600">
                  Gaya APA 7 sesuai pedoman kampus
                </p>
              </div>
            </div>
          </Reveal>

          <div className="border-t border-ink-200 lg:border-t-0">
            {secondary.map((f, i) => {
              const Icon = f.icon;
              return (
                <Reveal key={f.title} delay={i * 0.06}>
                  <div className="border-b border-ink-200 py-7 lg:first:pt-0">
                    <div className="flex items-center gap-3">
                      <Icon
                        size={22}
                        weight="bold"
                        className="text-primary-500"
                        aria-hidden="true"
                      />
                      <h3 className="font-heading text-body-xl font-bold text-navy">
                        {f.title}
                      </h3>
                    </div>
                    <p className="mt-2.5 max-w-[44ch] text-body-md text-ink-600">
                      {f.body}
                    </p>
                  </div>
                </Reveal>
              );
            })}
            <Reveal delay={0.12}>
              <p className="pt-5 font-body text-body-sm text-ink-500">
                Contoh tampilan, bukan dokumen nyata.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
