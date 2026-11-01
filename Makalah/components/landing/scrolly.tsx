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
    title: "Identitas masuk sendiri ke cover",
    body: "Isi judul, nama, NIM, kampus, dan tahun satu kali. Cover mengikuti urutan baku tanpa Anda menata apa pun.",
    detail: "judul → logo → penulis → nim → prodi → kota, tahun",
  },
  {
    title: "Ejaan dan margin dirapikan mesin",
    body: "Kalimat diperiksa ejaan bakunya, paragraf dirapatkan ke margin 4-4-3-3, rata kanan-kiri, 12 pt, spasi 1,5. Setiap perbaikan dicatat, bukan disembunyikan.",
    detail: `${CLEAN.findings.length} temuan pada contoh di samping`,
  },
  {
    title: "Sitasi menjadi daftar pustaka",
    body: "Tempel DOI atau isi data buku; Makalahin menyusunnya APA 7 dengan indentasi menggantung dan urutan alfabetis, siap masuk ke halaman terakhir.",
    detail: "APA 7 · IEEE · DOI",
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
  const stageRefs = useRef<(HTMLDivElement | null)[]>([]);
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
    <section id="cara-kerja" className="border-t border-[color:var(--color-line)] bg-white">
      <div className="mx-auto w-full max-w-[1240px] px-5 pt-20 sm:px-6 lg:pt-28">
        <p className="chip">Cara kerja</p>
        <div className="mt-5 grid gap-5 border-b border-[color:var(--color-line)] pb-10 lg:grid-cols-12 lg:items-end lg:gap-x-14">
          <h2 className="max-w-[24ch] text-[clamp(1.9rem,3.4vw,2.8rem)] font-semibold leading-[1.08] tracking-[-0.02em] lg:col-span-6">
            Tiga langkah dari draf berantakan ke PDF siap cetak
          </h2>
          <p className="max-w-[46ch] text-[0.98rem] leading-relaxed text-ink-soft lg:col-span-5 lg:col-start-8">
            Kerangka, ejaan, dan sitasi dikerjakan mesin. Anda tetap memutuskan isinya — mesin hanya
            menjaga bentuknya tetap sesuai standar.
          </p>
        </div>
      </div>

      <div className="mx-auto grid w-full max-w-[1240px] gap-x-14 px-5 sm:px-6 lg:grid-cols-12">
        <div className="lg:col-span-5 lg:pt-10">
          <div className="space-y-4">
            {STAGES.map((s, i) => (
              <div
                key={s.title}
                ref={(el) => {
                  stageRefs.current[i] = el;
                }}
                className={`scroll-mt-28 border-l-2 py-5 pl-4 transition-colors duration-500 lg:min-h-[30vh] ${
                  active === i
                    ? "border-[var(--color-brand)]"
                    : "border-[color:var(--color-line)]"
                }`}
              >
                <div
                  className={`rounded-xl px-4 py-3 transition-colors duration-500 ${
                    active === i ? "bg-[var(--color-surface)]" : ""
                  }`}
                >
                  <div className="flex items-baseline gap-3">
                    <span className="meta pt-1">{String(i + 1).padStart(2, "0")}</span>
                    <h3
                      className={`text-[1.12rem] font-semibold leading-snug tracking-[-0.01em] sm:text-[1.25rem] ${
                        active === i ? "text-ink" : "text-ink-soft"
                      }`}
                    >
                      {s.title}
                    </h3>
                  </div>
                  <p className="mt-2.5 max-w-[42ch] text-[0.95rem] leading-relaxed text-ink-soft">
                    {s.body}
                  </p>
                  <p className="meta mt-3">{s.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="sticky top-[88px] py-8 lg:top-24 lg:pt-10">
            <div className="relative mx-auto w-[min(100%,290px)] sm:w-[min(100%,380px)]">
              <div
                aria-hidden
                className="pointer-events-none absolute -inset-x-5 -inset-y-7 rounded-2xl border border-[color:var(--color-line)] bg-[var(--color-surface)]"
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
                  <ul className="mt-3 hidden gap-1.5 sm:grid">
                    {["judul", "penulis + nim", "program studi", "kota, tahun"].map((f, i) => (
                      <li
                        key={f}
                        className="flex items-center gap-2 rounded-lg bg-ice px-2.5 py-1.5 text-[0.78rem] font-bold text-ink transition-opacity duration-500"
                        style={{ opacity: active === 0 ? 1 : 0, transitionDelay: `${i * 70}ms` }}
                      >
                        <i aria-hidden className="ri-checkbox-circle-fill text-[15px]" />
                        {f}
                      </li>
                    ))}
                  </ul>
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
                <p className="meta mt-3 rounded-lg bg-mint/60 px-2.5 py-2 !text-ink">
                  {CLEAN.findings.length} perbaikan ejaan · margin 4·4·3·3 · 12 pt / 1,5
                </p>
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
                <p className="meta mt-3 rounded-lg bg-mint/60 px-2.5 py-2 !text-ink">
                  gaya APA 7 · indentasi menggantung 1,27 cm
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
