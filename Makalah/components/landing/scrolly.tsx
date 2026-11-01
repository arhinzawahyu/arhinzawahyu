"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Paper, type PaperMeta } from "../paper";
import { puebiCheck } from "@/lib/puebi";

const META: PaperMeta = {
  title: "Pengaruh Literasi Digital terhadap Kualitas Penulisan Akademik Mahasiswa",
  campus: "Universitas Hasanuddin",
  author: "Alya Rahmadani",
  nim: "H071231045",
  program: "Program Studi Sastra Indonesia",
  city: "Makassar",
  year: "2026",
};

const RAW =
  "Praktek  penulisan  akademik  dimana  mahasiswa  sering  merubah  format  secara  manual  membuat  waktu  tersita  pada  hal  yang  seharusnya  otomatis .  Aktifitas  menata  margin ,  spasi  dan  sitasi  menjadi  beban  tersendiri  ketika  tenggat  sudah  dekat .";

const CLEAN = puebiCheck(RAW);

const STAGES = [
  {
    title: "Identitas jadi cover",
    body: "Isi judul, nama, NIM, kampus, dan tahun sekali. Cover mengikuti urutan baku.",
  },
  {
    title: "Ejaan dan margin dirapikan",
    body: "Ejaan diperiksa, margin jatuh ke 4·4·3·3, rata kanan-kiri, 12 pt, spasi 1,5.",
  },
  {
    title: "Sitasi jadi daftar pustaka",
    body: "Tempel DOI atau data buku. Tersusun APA 7 dengan indentasi menggantung.",
  },
];

const CITATIONS = [
  { formatted_text: "Ginanjar, A. S. (2019). Literasi digital dan kompetensi menulis mahasiswa. Jurnal Pendidikan Bahasa, 8(2), 141–158." },
  { formatted_text: "Sugiyono. (2019). Metode penelitian kuantitatif, kualitatif, dan R&D. Alfabeta." },
  { formatted_text: "Wardhani, R. & Kusuma, A. (2021). Panduan penulisan karya ilmiah standar nasional. Deepublish." },
];

export function Scrolly() {
  const [active, setActive] = useState(0);
  const [reduced, setReduced] = useState(false);
  const stageRefs = useRef<(HTMLLIElement | null)[]>([]);
  const cleanRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setReduced(true);
      setActive(2);
      return;
    }
    gsap.registerPlugin(ScrollTrigger);
    const triggers: ScrollTrigger[] = [];
    stageRefs.current.forEach((el, i) => {
      if (!el) return;
      triggers.push(
        ScrollTrigger.create({
          trigger: el,
          start: "top 60%",
          end: "bottom 60%",
          onToggle: (self) => self.isActive && setActive(i),
        }),
      );
    });
    return () => triggers.forEach((t) => t.kill());
  }, []);

  useEffect(() => {
    if (reduced || !cleanRef.current) return;
    const el = cleanRef.current;
    gsap.fromTo(
      el,
      { clipPath: "inset(0 0 100% 0)" },
      {
        clipPath: "inset(0 0 0% 0)",
        duration: 1.1,
        ease: "power2.inOut",
        scrollTrigger: { trigger: el, start: "top 70%", once: true },
      },
    );
  }, [reduced]);

  return (
    <section id="cara-kerja" className="border-t border-[color:var(--color-line)]">
      <div className="mx-auto w-full max-w-[1240px] px-6 pt-28 sm:px-8 lg:pt-40">
        <h2 className="max-w-[18ch] text-[clamp(2.1rem,4vw,3.2rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
          Dari draf berantakan ke PDF siap cetak.
        </h2>
      </div>

      <div className="mx-auto grid w-full max-w-[1240px] gap-x-16 px-6 pb-28 sm:px-8 lg:grid-cols-12 lg:pb-40">
        <div className="lg:col-span-5 lg:pt-16">
          <ol className="space-y-16 lg:space-y-28">
            {STAGES.map((s, i) => (
              <li
                key={s.title}
                ref={(el) => {
                  stageRefs.current[i] = el;
                }}
                className="scroll-mt-32"
              >
                <span
                  className={`font-mono text-[0.72rem] tabular-nums tracking-[0.14em] transition-colors duration-500 ${
                    active === i ? "text-[var(--color-brand)]" : "text-ink-muted"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 max-w-[20ch] text-[1.4rem] font-semibold leading-[1.2] tracking-[-0.02em] sm:text-[1.7rem]">
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    aria-pressed={active === i}
                    className="cursor-pointer text-left transition-colors duration-300 hover:text-[var(--color-brand)]"
                  >
                    {s.title}
                  </button>
                </h3>
                <p className="mt-3 max-w-[34ch] text-[0.98rem] leading-7 text-ink-soft">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="lg:col-span-7">
          <div className="sticky top-28 mt-20 py-4 lg:mt-0 lg:top-32">
            <div className="relative mx-auto w-[min(100%,300px)] sm:w-[min(100%,380px)]">
              <div
                aria-hidden
                className="pointer-events-none absolute -inset-x-6 -inset-y-8 rounded-2xl border border-[color:var(--color-line)] bg-[var(--color-surface)]"
              />
              <div
                className="relative grid place-items-center transition-all duration-[600ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
                style={{
                  opacity: active === 0 ? 1 : 0,
                  transform: active === 0 ? "none" : "translateY(-18px) scale(0.97)",
                  pointerEvents: active === 0 ? "auto" : "none",
                }}
                aria-hidden={active !== 0}
              >
                <div className="w-full">
                  <Paper meta={META} guides />
                </div>
              </div>

              <div
                className="absolute inset-0 transition-all duration-[600ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
                style={{
                  opacity: active === 1 ? 1 : 0,
                  transform: active === 1 ? "none" : "translateY(18px) scale(0.97)",
                  pointerEvents: active === 1 ? "auto" : "none",
                }}
                aria-hidden={active !== 1}
              >
                <Paper
                  meta={META}
                  page="body"
                  ragged
                  sections={[{ section_key: "bab1", content_markdown: RAW }]}
                  guides
                />
                <div ref={cleanRef} className="sheet absolute inset-0">
                  <div className="sheet-body">
                    <p className="text-center font-bold">BAB I PENDAHULUAN</p>
                    <p style={{ marginTop: "0.55em", textIndent: "1.27cm", textAlign: "justify" }}>
                      {CLEAN.fixed}
                    </p>
                  </div>
                </div>
              </div>

              <div
                className="absolute inset-0 transition-all duration-[600ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
                style={{
                  opacity: active === 2 ? 1 : 0,
                  transform: active === 2 ? "none" : "translateY(18px) scale(0.97)",
                  pointerEvents: active === 2 ? "auto" : "none",
                }}
                aria-hidden={active !== 2}
              >
                <Paper meta={META} page="pustaka" citations={CITATIONS} guides />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
