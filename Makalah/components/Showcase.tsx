"use client";

import { forwardRef, useEffect, useRef } from "react";
import { CheckCircle, ArrowDown } from "@phosphor-icons/react";
import { Reveal } from "./Reveal";

const captions = [
  {
    title: "Tempel apa adanya",
    body: "Berkas dari Word, catatan kuliah, atau hasil salin dari jurnal. Tidak perlu dirapikan dulu.",
  },
  {
    title: "Struktur terbentuk",
    body: "Bab, subbab, dan penomoran disusun mengikuti template. Daftar isi ikut menyesuaikan.",
  },
  {
    title: "Sitasi dan daftar pustaka",
    body: "Setiap rujukan masuk ke daftar pustaka dengan gaya yang diwajibkan kampus.",
  },
];

export function Showcase() {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const panels = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let ctx: { revert: () => void } | undefined;
    let mm: { revert: () => void; add: (q: string, fn: () => void) => void } | undefined;

    (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      gsap.registerPlugin(ScrollTrigger);

      ctx = gsap.context(() => {
        mm = gsap.matchMedia();
        mm.add("(min-width: 1024px)", () => {
          const els = panels.current;
          if (!els[0] || !els[1] || !els[2]) return;

          gsap.set([els[1], els[2]], { opacity: 0, y: 24 });

          const tl = gsap.timeline({
            defaults: { ease: "power2.inOut" },
            scrollTrigger: {
              trigger: stage.current,
              start: "top 60%",
              end: "bottom 80%",
              scrub: 0.7,
            },
          });

          tl.to(els[0], { opacity: 0, y: -24, duration: 0.4 })
            .to(els[1], { opacity: 1, y: 0, duration: 0.5 }, "<0.15")
            .to(els[1], { opacity: 0, y: -24, duration: 0.4 }, "+=0.45")
            .to(els[2], { opacity: 1, y: 0, duration: 0.5 }, "<0.15");
        });
      }, section);
    })();

    return () => {
      mm?.revert();
      ctx?.revert();
    };
  }, []);

  return (
    <section
      id="template"
      ref={section}
      className="relative scroll-mt-24 overflow-clip border-y border-ink-200 bg-ink-50/60 py-20 md:py-32"
    >
      <div className="container">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <div className="lg:py-4">
            <div className="lg:sticky lg:top-32">
              <Reveal>
                <h2 className="font-heading text-heading-lg text-navy md:text-heading-xl">
                  Dari tempelan berantakan ke naskah yang siap dibaca.
                </h2>
                <p className="mt-4 max-w-[40ch] text-body-lg text-ink-600">
                  Gulir untuk melihat apa yang berubah di setiap tahap.
                </p>
              </Reveal>

              <div className="mt-8 hidden space-y-6 lg:block">
                {captions.map((c) => (
                  <div key={c.title} className="border-t border-ink-300/70 pt-4">
                    <h3 className="font-heading text-body-lg font-bold text-navy">
                      {c.title}
                    </h3>
                    <p className="mt-1.5 max-w-[38ch] text-body-md text-ink-600">
                      {c.body}
                    </p>
                  </div>
                ))}
              </div>

              <a
                href="#gratis"
                className="mt-8 inline-flex min-h-[44px] items-center gap-2 text-body-sm font-semibold text-primary-600 underline decoration-primary-200 underline-offset-4 transition-colors hover:text-navy hover:decoration-primary-500"
              >
                Mulai dengan template kampusmu
                <ArrowDown size={16} weight="bold" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div ref={stage} className="relative lg:h-[165vh]">
            <div className="space-y-4 lg:sticky lg:top-28 lg:h-[20rem] lg:space-y-0">
              <Panel
                ref={(el) => {
                  panels.current[0] = el;
                }}
                label="Tahap 1"
                title="Teks mentah"
              >
                <div className="space-y-2">
                  <p className="font-body text-[13px] text-ink-500">
                    pengaruh literasi digital terhadap minat baca mahasiswa
                    skripsi oleh arinza wahyu bab 1 pendahuluan latar belakang
                    minat baca menurun karena gadget...
                  </p>
                  <p className="font-body text-[13px] text-ink-500">
                    (lanjutan catatan, belum ada penomoran, belum ada sitasi)
                  </p>
                </div>
                <div className="mt-4 rounded-lg border border-dashed border-ink-300 bg-ink-50 p-3">
                  <p className="font-body text-[11px] text-ink-500">
                    Margin, spasi, dan urutan bab masih mengikuti berkas asal.
                  </p>
                </div>
              </Panel>

              <Panel
                ref={(el) => {
                  panels.current[1] = el;
                }}
                label="Tahap 2"
                title="Struktur terbentuk"
              >
                <div className="grid gap-4 sm:grid-cols-[0.55fr_1fr]">
                  <div className="rounded-lg bg-ink-50 p-3">
                    <p className="font-heading text-[10px] font-bold uppercase tracking-[0.08em] text-ink-500">
                      Daftar isi
                    </p>
                    <ul className="mt-2 space-y-1.5 font-body text-[11px] text-ink-600">
                      <li className="flex justify-between gap-2">
                        <span>BAB I Pendahuluan</span>
                        <span className="text-ink-500">1</span>
                      </li>
                      <li className="flex justify-between gap-2 pl-2">
                        <span>1.1 Latar Belakang</span>
                        <span className="text-ink-500">1</span>
                      </li>
                      <li className="flex justify-between gap-2 pl-2">
                        <span>1.2 Rumusan Masalah</span>
                        <span className="text-ink-500">3</span>
                      </li>
                      <li className="flex justify-between gap-2">
                        <span>BAB II Tinjauan</span>
                        <span className="text-ink-500">4</span>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <p className="font-heading text-[11px] font-bold text-navy">
                      BAB I PENDAHULUAN
                    </p>
                    <p className="mt-2 font-heading text-[11px] font-semibold text-ink-700">
                      1.1 Latar Belakang
                    </p>
                    <div className="mt-2 space-y-1.5" aria-hidden="true">
                      <div className="h-1.5 w-full rounded-full bg-ink-100" />
                      <div className="h-1.5 w-[94%] rounded-full bg-ink-100" />
                      <div className="h-1.5 w-[88%] rounded-full bg-ink-100" />
                    </div>
                    <p className="mt-3 font-heading text-[11px] font-semibold text-ink-700">
                      1.2 Rumusan Masalah
                    </p>
                    <div className="mt-2 space-y-1.5" aria-hidden="true">
                      <div className="h-1.5 w-[90%] rounded-full bg-ink-100" />
                      <div className="h-1.5 w-[70%] rounded-full bg-ink-100" />
                    </div>
                  </div>
                </div>
              </Panel>

              <Panel
                ref={(el) => {
                  panels.current[2] = el;
                }}
                label="Tahap 3"
                title="Sitasi dan daftar pustaka"
              >
                <div className="space-y-2">
                  <div className="flex items-start gap-2">
                    <span className="mt-1 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-success-50">
                      <CheckCircle size={12} weight="bold" className="text-success-500" aria-hidden="true" />
                    </span>
                    <p className="font-body text-[12px] text-ink-600">
                      Minat baca mahasiswa turun ketika waktu layar meningkat
                      (Pratama, 2022).
                    </p>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="mt-1 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-success-50">
                      <CheckCircle size={12} weight="bold" className="text-success-500" aria-hidden="true" />
                    </span>
                    <p className="font-body text-[12px] text-ink-600">
                      Literasi digital perlu dilatih, bukan hanya disediakan
                      (Sugiyono, 2021).
                    </p>
                  </div>
                </div>

                <div className="mt-4 rounded-lg border border-ink-200 bg-white p-3">
                  <p className="font-heading text-[10px] font-bold uppercase tracking-[0.08em] text-ink-500">
                    Daftar pustaka (APA 7)
                  </p>
                  <p className="mt-2 font-body text-[11px] leading-relaxed text-ink-600">
                    Pratama, R. (2022). <em>Literasi digital dan minat baca</em>.
                    Jakarta: Pustaka Nusa.
                  </p>
                  <p className="mt-1 font-body text-[11px] leading-relaxed text-ink-600">
                    Sugiyono. (2021). <em>Metode penelitian kuantitatif</em>.
                    Bandung: Alfabeta.
                  </p>
                </div>
              </Panel>

              <div className="absolute -bottom-8 left-0 hidden items-center gap-2 lg:flex">
                <span className="font-body text-[11px] font-medium text-ink-500">
                  Contoh tampilan, bukan dokumen nyata.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

type PanelProps = {
  children: React.ReactNode;
  label: string;
  title: string;
};

function PanelInner(
  { children, label, title }: PanelProps,
  ref: React.ForwardedRef<HTMLDivElement>,
) {
  return (
    <div
      ref={ref}
      className="paper e2 rounded-xl p-5 md:p-7 lg:absolute lg:inset-0 lg:overflow-auto"
    >
      <div className="flex items-center justify-between border-b border-ink-200 pb-3">
        <span className="font-heading text-[10px] font-bold uppercase tracking-[0.12em] text-ink-500">
          {label}
        </span>
        <span className="rounded-full bg-primary-50 px-2.5 py-1 font-body text-[11px] font-semibold text-primary-700">
          {title}
        </span>
      </div>
      <div className="mt-4">{children}</div>
    </div>
  );
}

const Panel = forwardRef<HTMLDivElement, PanelProps>(PanelInner);
