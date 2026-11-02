import { FileArrowUp, FileDoc, NotePencil } from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "./Reveal";

const steps = [
  {
    icon: FileArrowUp,
    title: "Pasang template",
    body: "Unggah berkas .docx atau .md dari kampus. Makalahin membaca margin, spasi, penomoran, dan gaya sitasi yang diwajibkan.",
    detail: "Sekali pasang, berlaku untuk semua dokumen berikutnya.",
  },
  {
    icon: NotePencil,
    title: "Tulis dan sitasi",
    body: "Tulis per bab. Bantuan AI merapikan kalimat dan menyusun argumen, sementara sitasi dibentuk dari DOI, judul, atau tautan.",
    detail: "Setiap saran menyebut sumbernya dan bisa ditolak.",
  },
  {
    icon: FileDoc,
    title: "Periksa lalu ekspor",
    body: "Pemeriksa struktur menandai bab kosong dan daftar pustaka yang belum sinkron. Ekspor ke .docx tanpa mengubah format.",
    detail: "Dokumen terbuka di Word dengan aturan kampus tetap utuh.",
  },
];

export function Steps() {
  return (
    <section
      id="cara-kerja"
      className="scroll-mt-24 border-t border-ink-200 bg-ink-50/50 py-20 md:py-32"
    >
      <div className="container grid gap-12 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
        <Reveal className="self-start lg:sticky lg:top-28">
          <h2 className="font-heading text-heading-lg leading-[1.15] text-navy md:text-[2.75rem]">
            Satu alur, dari berkas kampus sampai siap dikumpulkan.
          </h2>
          <p className="mt-5 max-w-[40ch] text-body-lg text-ink-600">
            Tidak ada perpindahan tab antara Word, pedoman format, dan mesin
            pencari jurnal.
          </p>
        </Reveal>

        <ol className="border-t border-ink-300/70">
          {steps.map((s, i) => {
            const Icon = s.icon;
            return (
              <Reveal as="li" key={s.title} delay={i * 0.07}>
                <div className="grid gap-4 border-b border-ink-300/70 py-8 sm:grid-cols-[auto_1fr] sm:gap-8">
                  <span
                    aria-hidden="true"
                    className="font-display text-[2rem] font-extrabold leading-none tracking-[-0.03em] text-primary-300 sm:text-[2.5rem]"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="flex items-center gap-2.5 font-heading text-heading-sm font-bold text-navy">
                      <Icon
                        size={20}
                        weight="bold"
                        className="text-primary-500"
                        aria-hidden="true"
                      />
                      {s.title}
                    </h3>
                    <p className="mt-2 max-w-[56ch] text-body-md text-ink-600">
                      {s.body}
                    </p>
                    <p className="mt-3 font-body text-body-sm text-ink-500">
                      {s.detail}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
