"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Paper } from "../paper";
import { AuthDialog } from "../auth";
import { HeroTrail } from "../ui/hero-designali";

const DEMO = {
  title: "Pengaruh Literasi Digital terhadap Kualitas Penulisan Akademik Mahasiswa",
  campus: "Universitas Hasanuddin",
  author: "Alya Rahmadani",
  nim: "H071231045",
  program: "Program Studi Sastra Indonesia",
  city: "Makassar",
  year: "2026",
};

const BODY = [
  {
    section_key: "bab1",
    content_markdown: `### 1.1 Latar Belakang

Perkembangan teknologi informasi telah mengubah cara mahasiswa mengakses dan mengolah sumber belajar. Literasi digital tidak lagi sekadar kemampuan mengoperasikan perangkat, tetapi mencakup kemampuan menilai, menyusun, dan menyajikan informasi secara etis (Kementerian Pendidikan, 2021).

Kemampuan tersebut berbanding lurus dengan kualitas tulisan akademik. Mahasiswa yang terbiasa memverifikasi sumber cenderung menghasilkan argumen yang lebih runtut dan sitasi yang dapat dipertanggungjawabkan. Sebaliknya, penulis yang mengandalkan sumber sekunder tanpa penelusuran memadai sering terjebak pada kutipan yang lemah dan tidak relevan dengan rumusan masalah.

Persoalan penulisan akademik mahasiswa tidak berhenti pada isi. Aspek mekanis seperti margin, jarak baris, dan gaya sitasi turut menentukan kelayakan naskah ketika diajukan pada jurnal maupun lomba karya tulis.

### 1.2 Rumusan Masalah

1. Bagaimana tingkat literasi digital mahasiswa Program Studi Sastra Indonesia?
2. Sejauh mana literasi digital memengaruhi kualitas penulisan akademik?

### 1.3 Tujuan Penelitian

Penelitian ini bertujuan mendeskripsikan tingkat literasi digital mahasiswa serta mengukur pengaruhnya terhadap kualitas penulisan akademik pada tugas mata kuliah kepenulisan. Hasil penelitian diharapkan menjadi dasar penyusunan panduan penulisan yang lebih kontekstual.

### 1.4 Manfaat Penelitian

Secara teoretis, penelitian ini memperkaya kajian literasi digital dalam ranah pendidikan bahasa. Secara praktis, temuan dapat dimanfaatkan program studi untuk merancang pelatihan penulisan, sekaligus menjadi acuan mahasiswa dalam menyiapkan naskah sesuai standar nasional.`,
  },
];

const CHIPS = ["PUEBI · EYD V", "APA 7 / IEEE", "A4 4·4·3·3"];

const METRICS: [string, string][] = [
  ["4·4·3·3", "margin cm"],
  ["12", "pt Times NR"],
  ["1,5", "spasi baris"],
];

export function Hero() {
  const desk = useRef<HTMLDivElement>(null);
  const sheet = useRef<HTMLDivElement>(null);
  const [auth, setAuth] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!desk.current || !sheet.current) return;
    const rx = gsap.quickTo(sheet.current, "rotationX", { duration: 0.6, ease: "power3.out" });
    const ry = gsap.quickTo(sheet.current, "rotationY", { duration: 0.6, ease: "power3.out" });
    const lift = gsap.quickTo(sheet.current, "y", { duration: 0.6, ease: "power3.out" });

    const move = (e: PointerEvent) => {
      const box = desk.current!.getBoundingClientRect();
      const px = (e.clientX - box.left) / box.width - 0.5;
      const py = (e.clientY - box.top) / box.height - 0.5;
      ry(px * 12);
      rx(-py * 9);
      lift(-6);
    };
    const leave = () => {
      ry(0);
      rx(0);
      lift(0);
    };
    const node = desk.current;
    node.addEventListener("pointermove", move);
    node.addEventListener("pointerleave", leave);

    // fromTo, not from: React double-invokes effects in dev, and `from` would
    // record the mid-flight opacity as its end state, leaving the sheet ghosted.
    gsap.fromTo(
      sheet.current,
      { y: 46, rotation: -3.2, opacity: 0 },
      { y: 0, rotation: 0, opacity: 1, duration: 1.1, ease: "expo.out", delay: 0.15 },
    );

    return () => {
      node.removeEventListener("pointermove", move);
      node.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <section className="hero-band relative isolate overflow-hidden border-b border-[color:var(--color-line)] pt-24 sm:pt-28">
      <div aria-hidden className="lp-grain pointer-events-none absolute inset-0" />
      <HeroTrail className="absolute inset-0" />
      <div className="relative mx-auto w-full max-w-[1240px] px-5 pb-16 pt-8 sm:px-6 sm:pb-20 lg:pt-14">
        <div className="grid items-center gap-y-12 lg:grid-cols-12 lg:gap-x-14">
          <div className="lg:col-span-5">
            <ul className="flex flex-wrap gap-2">
              {CHIPS.map((c) => (
                <li key={c} className="chip">
                  {c}
                </li>
              ))}
            </ul>

            <h1 className="mt-6 max-w-[18ch] text-[clamp(2.05rem,3.6vw,2.95rem)] font-semibold leading-[1.08] tracking-[-0.02em]">
              Buat makalah standar nasional{" "}
              <span className="bg-gradient-to-r from-[#0062ff] via-[#2e7dff] to-[#051e57] bg-clip-text text-transparent">
                tanpa pusing format
              </span>
            </h1>
            <p className="mt-5 max-w-[46ch] text-[1rem] leading-6 text-ink-soft sm:text-[1.05rem] sm:leading-7">
              Tempel draf acak Anda. Makalahin menyusun cover, margin 4-4-3-3, Times New Roman 12 pt
              spasi 1,5, dan daftar pustaka APA 7 — lalu mengeluarkan PDF siap cetak.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button type="button" onClick={() => setAuth(true)} className="btn btn-brand">
                <i aria-hidden className="ri-file-add-line text-[18px]" />
                Buat makalah pertama
              </button>
              <a href="#format" className="btn btn-ghost">
                Lihat ukuran kertas
              </a>
            </div>

            <dl className="mt-10 grid grid-cols-3 divide-x divide-[color:var(--color-line)] border-y border-[color:var(--color-line)]">
              {METRICS.map(([value, label], i) => (
                <div key={label} className={i === 0 ? "py-4 pr-4" : "py-4 pl-4"}>
                  <dd className="text-[1.35rem] font-semibold leading-none tabular-nums">{value}</dd>
                  <dt className="mt-1.5 text-[0.78rem] leading-4 text-ink-muted">{label}</dt>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-7">
            <div
              ref={desk}
              className="relative mx-auto w-full max-w-[460px]"
              style={{ perspective: 1100 }}
            >
              <div ref={sheet} className="will-change-transform">
                <Paper meta={DEMO} page="body" sections={BODY} />
              </div>
            </div>
          </div>
        </div>
      </div>

      <AuthDialog open={auth} initialMode="register" onClose={() => setAuth(false)} />
    </section>
  );
}
