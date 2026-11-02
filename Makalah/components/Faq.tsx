"use client";

import { useId, useState } from "react";
import { Plus } from "@phosphor-icons/react";
import { Reveal } from "./Reveal";

const items = [
  {
    q: "Apakah benar gratis, tanpa batas dokumen?",
    a: "Ya. Makalahin tidak menyimpan fitur di balik langganan. Tidak ada biaya per dokumen dan tidak ada versi percobaan.",
  },
  {
    q: "Template kampus saya berbentuk .docx. Bisa dipakai?",
    a: "Bisa. Berkas .docx atau .md dari kampus dibaca lebih dulu untuk mengambil margin, spasi, penomoran, dan gaya sitasi. Setelah itu dokumen baru mengikuti aturan tersebut.",
  },
  {
    q: "Apakah hasil akhirnya persis mengikuti pedoman kampus?",
    a: "Makalahin menerapkan aturan yang terbaca dari template. Pedoman yang hanya dijelaskan lisan atau berada di luar berkas tetap perlu kamu periksa di halaman akhir sebelum dikumpulkan.",
  },
  {
    q: "Apakah AI menulis seluruh makalah untuk saya?",
    a: "Tidak. AI menyunting kalimat, merapikan argumen, dan menyarankan rujukan. Isi dan pertanggungjawaban tetap milik penulis.",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const base = useId();

  return (
    <section id="tanya" className="scroll-mt-24 border-t border-ink-200 bg-white py-20 md:py-32">
      <div className="container grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Reveal>
          <h2 className="font-heading text-heading-lg text-navy md:text-heading-xl">
            Yang sering ditanyakan.
          </h2>
          <p className="mt-4 max-w-[34ch] text-body-lg text-ink-600">
            Empat hal yang paling sering ditanyakan sebelum orang mulai menulis.
          </p>
        </Reveal>

        <div className="divide-y divide-ink-200 border-y border-ink-200">
          {items.map((item, i) => {
            const isOpen = open === i;
            const panelId = `${base}-panel-${i}`;
            const buttonId = `${base}-button-${i}`;
            return (
              <div key={item.q}>
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors duration-150 hover:text-primary-600"
                  >
                    <span className="font-heading text-body-lg font-semibold text-navy">
                      {item.q}
                    </span>
                    <span
                      className={`grid h-8 w-8 shrink-0 place-items-center rounded-md border border-ink-200 bg-white text-primary-500 transition-transform duration-slow ease-token ${
                        isOpen ? "rotate-45" : "rotate-0"
                      }`}
                      aria-hidden="true"
                    >
                      <Plus size={16} weight="bold" />
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className="pb-5 pr-12"
                >
                  <p className="max-w-[62ch] text-body-md text-ink-600">{item.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
