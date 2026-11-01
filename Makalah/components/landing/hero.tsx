"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Paper } from "../paper";
import { AuthDialog } from "../auth";
import { HeroTrail } from "../ui/hero-designali";
import { puebiCheck } from "@/lib/puebi";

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

const RAW =
  "praktek  penulisan  akademik  dimana  mahasiswa  sering  merubah  format  secara  manual ,  aktifitas  menata  margin ,  spasi  dan  sitasi  menjadi  beban  tersendiri  ketika  tenggat  sudah  dekat .  dosen  menilai  kerapian  naskah  sebelum  membaca  isinya ,  sehingga  kesalahan  teknis  kecil  sering  menutup  kualitas  gagasan  yang  sebenarnya  sudah  kuat .";

export function Hero() {
  const desk = useRef<HTMLDivElement>(null);
  const sheet = useRef<HTMLDivElement>(null);
  const [auth, setAuth] = useState(false);
  const [typed, setTyped] = useState("");
  const [formatted, setFormatted] = useState(false);

  // Illustrative only: the page types a messy draft, then snaps into the
  // formatted document. Not an input field.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setFormatted(true);
      return;
    }
    let i = 0;
    let reset: ReturnType<typeof setTimeout>;
    const type = setInterval(() => {
      i += 1;
      setTyped(RAW.slice(0, i));
      if (i >= RAW.length) {
        clearInterval(type);
        reset = setTimeout(() => setFormatted(true), 700);
      }
    }, 16);
    return () => {
      clearInterval(type);
      clearTimeout(reset);
    };
  }, []);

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
    <section className="relative isolate overflow-hidden bg-white pt-28 sm:pt-32">
      <HeroTrail className="absolute inset-0" />
      <div className="relative mx-auto w-full max-w-[1240px] px-6 pb-24 pt-12 sm:px-8 sm:pb-32 lg:pt-20">
        <div className="grid items-center gap-y-16 lg:grid-cols-12 lg:gap-x-16">
          <div className="lg:col-span-5">
            <h1 className="max-w-[17ch] text-[clamp(2.15rem,3.9vw,3.15rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
              Makalah standar nasional, tanpa pusing format.
            </h1>
            <p className="mt-6 max-w-[38ch] text-[1rem] leading-7 text-ink-soft">
              Tempel draf acak. Makalahin menyusun cover, margin, ejaan, dan sitasi, lalu mengeluarkan
              PDF siap cetak.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <button type="button" onClick={() => setAuth(true)} className="btn btn-brand">
                <i aria-hidden className="ri-file-add-line text-[18px]" />
                Buat makalah pertama
              </button>
              <a href="#format" className="btn btn-ghost">
                Lihat ukuran kertas
              </a>
            </div>

          </div>

          <div className="lg:col-span-7">
            <div
              ref={desk}
              className="relative mx-auto w-full max-w-[460px]"
              style={{ perspective: 1100 }}
            >
              <div ref={sheet} className="will-change-transform">
                <Paper
                  meta={DEMO}
                  page="body"
                  sections={
                    formatted ? BODY : [{ section_key: "bab1", content_markdown: typed || " " }]
                  }
                  ragged={!formatted}
                  guides
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <AuthDialog open={auth} initialMode="register" onClose={() => setAuth(false)} />
    </section>
  );
}
