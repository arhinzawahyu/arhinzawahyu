"use client";

import { useState } from "react";
import { AuthDialog } from "../auth";

const TERMS: [string, string][] = [
  ["masa aktif", "30 hari"],
  ["generate", "300 / bulan"],
  ["ekspor", "PDF A4"],
  ["sitasi", "APA 7 · IEEE"],
  ["berhenti", "kapan saja"],
];

const INCLUDED = [
  "Pemeriksaan PUEBI/EYD setiap simpan.",
  "Pratinjau A4 1:1 dan PDF siap cetak.",
  "Riwayat makalah tersimpan.",
];

const PLANS = [
  { label: "1 bulan", price: 29000, months: 1, active: "30 hari" },
  { label: "3 bulan", price: 79000, months: 3, active: "90 hari" },
  { label: "6 bulan", price: 149000, months: 6, active: "180 hari" },
];

const rupiah = (n: number) => `Rp ${n.toLocaleString("id-ID")}`;

export function Pricing() {
  const [auth, setAuth] = useState(false);
  const [plan, setPlan] = useState(0);
  const chosen = PLANS[plan];
  const perMonth = Math.round(chosen.price / chosen.months);
  const save = Math.round((1 - perMonth / 29000) * 100);
  const terms: [string, string][] = TERMS.map(([label, value]) =>
    label === "masa aktif" ? [label, chosen.active] : [label, value],
  );

  return (
    <section id="harga" className="border-t border-[color:var(--color-line)]">
      <div className="mx-auto w-full max-w-[1240px] px-6 py-28 sm:px-8 lg:py-40">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-x-16">
          <div className="lg:col-span-6">
            <h2 className="max-w-[16ch] text-[clamp(2.1rem,4vw,3.2rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
              Satu tarif. Semua fitur.
            </h2>
            <p className="mt-5 max-w-[36ch] text-[0.98rem] leading-7 text-ink-soft">
              Tanpa tingkatan. Tanpa kredit yang habis sebelum tenggat.
            </p>

            <ul className="mt-10 space-y-3.5">
              {INCLUDED.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[0.95rem] leading-7 text-ink-soft">
                  <i aria-hidden className="ri-check-line mt-1 text-[17px] text-[var(--color-brand)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <div className="border-t border-[color:var(--color-line)] pt-8">
              <div className="flex gap-5" role="group" aria-label="Durasi langganan">
                {PLANS.map((p, i) => (
                  <button
                    key={p.label}
                    type="button"
                    onClick={() => setPlan(i)}
                    aria-pressed={i === plan}
                    className={`cursor-pointer border-b pb-1 text-[0.9rem] transition-colors duration-200 ${
                      i === plan
                        ? "border-[var(--color-brand)] text-[var(--color-brand)]"
                        : "border-transparent text-ink-muted hover:text-ink"
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>

              <p className="mt-8 font-mono text-[clamp(2.6rem,5vw,3.4rem)] font-medium leading-none tracking-[-0.03em] tabular-nums text-[var(--color-brand)]">
                {rupiah(chosen.price)}
              </p>
              <p className="mt-3 text-[0.85rem] text-ink-muted">
                {chosen.months === 1
                  ? "per bulan · berhenti kapan saja"
                  : `${rupiah(perMonth)} per bulan · hemat ${save}%`}
              </p>

              <dl className="mt-8">
                {terms.map(([label, value]) => (
                  <div
                    key={label}
                    className="flex items-baseline justify-between gap-6 border-b border-[color:var(--color-line)] py-3"
                  >
                    <dt className="text-[0.9rem] text-ink-soft">{label}</dt>
                    <dd className="font-mono text-[0.8rem] tabular-nums text-ink">{value}</dd>
                  </div>
                ))}
              </dl>

              <button type="button" onClick={() => setAuth(true)} className="btn btn-brand mt-8 w-full">
                <i aria-hidden className="ri-file-add-line text-[17px]" />
                Buat makalah pertama
              </button>
            </div>
          </div>
        </div>

        <div className="mt-24 flex flex-wrap items-center justify-between gap-6 border-t border-[color:var(--color-line)] pt-8">
          <p className="max-w-[42ch] text-[0.95rem] leading-7 text-ink-soft">
            Kelas dan program studi: kuota, template institusi, dukungan langsung.
          </p>
          <a
            className="btn btn-ghost btn-sm"
            href="mailto:halo@makalahin.id?subject=Penawaran%20Makalahin%20untuk%20program%20studi"
          >
            Minta penawaran
            <i aria-hidden className="ri-arrow-right-line text-[16px]" />
          </a>
        </div>

        <p className="meta mt-8">harga rencana, penagihan belum aktif di versi ini.</p>
      </div>

      <AuthDialog open={auth} initialMode="register" onClose={() => setAuth(false)} />
    </section>
  );
}
