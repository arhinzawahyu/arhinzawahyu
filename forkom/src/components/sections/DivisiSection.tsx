"use client";

import { useState } from "react";
import { Plus, Minus } from "@phosphor-icons/react";
import { divisiList } from "@/data/forkomContent";
import type { DivisiSlugAktif } from "@/types/forkom";

export function DivisiSection() {
  const [aktif, setAktif] = useState<DivisiSlugAktif>("rdk");
  const [accordion, setAccordion] = useState<DivisiSlugAktif | null>("rdk");

  const detail = divisiList.find((item) => item.slug === aktif) ?? divisiList[0];
  if (!detail) return null;

  return (
    <section
      id="divisi"
      aria-labelledby="judul-divisi"
      className="border-b border-hairline bg-canvas py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1180px] px-5 sm:px-8 lg:px-10">
        <div className="max-w-[56ch]">
          <h2
            id="judul-divisi"
            className="font-display text-[clamp(2rem,4vw,2.75rem)] font-extrabold leading-[1.15] tracking-[-0.025em] text-ink"
          >
            Lima divisi, satu mandat kerja
          </h2>
          <p className="mt-4 text-[16px] leading-[1.7] text-ink-soft">
            Setiap divisi memegang bagian agenda yang berbeda. RDK menjadi
            penopang utama kegiatan riset dan pengembangan keilmuan.
          </p>
        </div>

        <div className="mt-12 hidden gap-8 lg:grid lg:grid-cols-12">
          <div className="lg:col-span-5">
            <ul
              role="tablist"
              aria-label="Daftar divisi"
              aria-orientation="vertical"
              className="space-y-2.5"
            >
              {divisiList.map((item) => {
                const dipilih = item.slug === aktif;
                return (
                  <li key={item.slug}>
                    <button
                      type="button"
                      role="tab"
                      id={`tab-${item.slug}`}
                      aria-selected={dipilih}
                      aria-controls={`panel-${item.slug}`}
                      onClick={() => setAktif(item.slug)}
                      className={`flex w-full items-center justify-between gap-4 rounded-[14px] border px-5 py-4 text-left transition-colors ${
                        dipilih
                          ? "border-cobalt bg-cobalt text-white"
                          : "border-hairline bg-canvas text-ink hover:border-electric"
                      }`}
                    >
                      <span>
                        <span className="block font-display text-[16px] font-bold tracking-[-0.01em]">
                          {item.fullName}
                        </span>
                        <span
                          className={`mt-0.5 block text-[12px] ${
                            dipilih ? "text-white/75" : "text-ink-soft"
                          }`}
                        >
                          {item.shortName.toUpperCase()}
                        </span>
                      </span>
                      {item.isCoreHighlight ? (
                        <span
                          className={`rounded-[6px] px-2 py-1 text-[10px] font-medium ${
                            dipilih ? "bg-white text-cobalt" : "bg-violet/10 text-violet"
                          }`}
                        >
                          INTI
                        </span>
                      ) : null}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <div
              role="tabpanel"
              id={`panel-${detail.slug}`}
              aria-labelledby={`tab-${detail.slug}`}
              tabIndex={0}
              className="rounded-[16px] bg-cobalt p-7 text-white sm:p-8"
            >
              <p className="text-[12px] font-medium text-white/75">
                {detail.shortName.toUpperCase()}
              </p>
              <h3 className="mt-2 font-display text-[24px] font-extrabold leading-tight tracking-[-0.02em] text-white">
                {detail.fullName}
              </h3>
              <p className="mt-3 text-[16px] leading-[1.7] text-white/85">{detail.mandate}</p>

              <p className="mt-7 text-[12px] font-medium text-white/70">
                Koordinator
              </p>
              <p className="mt-1.5 text-[15px] font-medium text-white">{detail.koordinator}</p>

              <p className="mt-6 text-[12px] font-medium text-white/70">
                Fokus kerja
              </p>
              <ul className="mt-2 grid grid-cols-1 gap-x-6 sm:grid-cols-2">
                {detail.focusAreas.map((fokus) => (
                  <li
                    key={fokus}
                    className="flex gap-2.5 border-b border-white/15 py-2.5 text-[15px] leading-[1.6] text-white/90"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white/80"
                    />
                    {fokus}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 lg:hidden">
          <ul className="divide-y divide-hairline border-y border-hairline">
            {divisiList.map((item) => {
              const terbuka = accordion === item.slug;
              return (
                <li key={item.slug}>
                  <h3>
                    <button
                      type="button"
                      onClick={() => setAccordion(terbuka ? null : item.slug)}
                      aria-expanded={terbuka}
                      aria-controls={`isi-${item.slug}`}
                      className="flex min-h-[64px] w-full items-center justify-between gap-4 py-4 text-left"
                    >
                      <span>
                        <span className="block font-display text-[16px] font-bold text-ink">
                          {item.fullName}
                        </span>
                        <span className="mt-0.5 block text-[12px] text-ink-soft">
                          {item.shortName.toUpperCase()}
                          {item.isCoreHighlight ? " / INTI" : ""}
                        </span>
                      </span>
                      {terbuka ? (
                        <Minus size={18} weight="bold" aria-hidden="true" className="shrink-0 text-cobalt" />
                      ) : (
                        <Plus size={18} weight="bold" aria-hidden="true" className="shrink-0 text-cobalt" />
                      )}
                    </button>
                  </h3>
                  <div id={`isi-${item.slug}`} hidden={!terbuka} className="pb-5">
                    <p className="text-[15.5px] leading-[1.7] text-ink-soft">{item.mandate}</p>
                    <p className="mt-3 text-[12px] font-medium text-ink-soft">
                      Koordinator
                    </p>
                    <p className="mt-1 text-[14.5px] text-ink">{item.koordinator}</p>
                    <ul className="mt-3 space-y-1.5">
                      {item.focusAreas.map((fokus) => (
                        <li key={fokus} className="flex gap-2.5 text-[14.5px] leading-[1.6] text-ink-soft">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet"
                          />
                          {fokus}
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
