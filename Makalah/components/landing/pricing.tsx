"use client";

import { useState } from "react";
import { AuthDialog } from "../auth";

const TERMS: [string, string][] = [
  ["masa aktif", "30 hari"],
  ["generate", "300 / bulan"],
  ["ekspor", "PDF A4 4-4-3-3"],
  ["sitasi", "APA 7 · IEEE"],
  ["puebi", "pemeriksaan penuh"],
  ["berhenti", "kapan saja"],
];

const INCLUDED = [
  "Pemeriksaan PUEBI/EYD setiap kali simpan.",
  "Sitasi tersusun dari judul, DOI, atau tautan.",
  "Pratinjau A4 1:1 dan PDF siap cetak.",
  "Riwayat makalah tersimpan, bisa dibuka lagi.",
];

export function Pricing() {
  const [auth, setAuth] = useState(false);

  return (
    <section id="harga" className="border-t border-[color:var(--color-line)] bg-white">
      <div className="mx-auto w-full max-w-[1240px] px-5 py-20 sm:px-6 lg:py-28">
        <p className="chip">Harga</p>

        <div className="mt-5 grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-x-14">
          <div className="lg:col-span-7 lg:self-start lg:pt-1">
            <h2 className="max-w-[24ch] text-[clamp(1.8rem,3.4vw,2.7rem)] font-semibold leading-[1.1] tracking-[-0.02em]">
              Satu tarif. Semua fitur.
            </h2>
            <p className="mt-4 max-w-[46ch] text-[0.98rem] leading-relaxed text-ink-soft">
              Tidak ada tingkatan yang harus dibandingkan, tidak ada kredit yang habis di tengah
              malam sebelum tenggat.
            </p>
            <ul className="mt-8 grid gap-x-8 gap-y-3.5 sm:grid-cols-2">
              {INCLUDED.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[0.95rem] leading-relaxed text-ink-soft">
                  <i aria-hidden className="ri-check-line mt-0.5 text-[17px] text-[var(--color-brand)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-[color:var(--color-line)] bg-white p-6 shadow-[0_18px_40px_-28px_rgba(5,30,87,0.28)] sm:p-7">
              <div className="flex items-baseline justify-between gap-4 border-b border-[color:var(--color-line)] pb-4">
                <span className="text-[0.8rem] font-medium text-ink-muted">Rencana bulanan</span>
                <span className="meta">mk-01</span>
              </div>

              <p className="mt-5 text-[clamp(2.3rem,5vw,2.9rem)] font-semibold leading-none tracking-[-0.02em] tabular-nums">
                Rp 29.000
              </p>
              <p className="mt-2 text-[0.85rem] text-ink-muted">per bulan, berhenti kapan saja</p>

              <dl className="mt-5">
                {TERMS.map(([label, value]) => (
                  <div
                    key={label}
                    className="flex items-baseline justify-between gap-6 border-b border-[color:var(--color-line)] py-2.5 last:border-b-0"
                  >
                    <dt className="text-[0.88rem] text-ink-soft">{label}</dt>
                    <dd className="font-mono text-[0.8rem] font-medium tabular-nums text-ink">{value}</dd>
                  </div>
                ))}
              </dl>

              <button type="button" onClick={() => setAuth(true)} className="btn btn-brand mt-6 w-full">
                <i aria-hidden className="ri-file-add-line text-[17px]" />
                Buat makalah pertama
              </button>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-5 rounded-2xl border border-[color:var(--color-line)] bg-[var(--color-surface)] px-6 py-5">
          <div>
            <h3 className="text-[1.02rem] font-semibold tracking-[-0.01em]">Kelas dan program studi</h3>
            <p className="mt-1 max-w-[64ch] text-[0.92rem] leading-relaxed text-ink-soft">
              Kuota kelas, template institusi sendiri, undangan mahasiswa massal, dan dukungan langsung.
            </p>
          </div>
          <a
            className="btn btn-ghost btn-sm"
            href="mailto:halo@makalahin.id?subject=Penawaran%20Makalahin%20untuk%20program%20studi"
          >
            Minta penawaran
            <i aria-hidden className="ri-arrow-right-line text-[16px]" />
          </a>
        </div>

        <p className="meta mt-5">harga rencana — penagihan belum aktif di versi ini.</p>
      </div>

      <AuthDialog open={auth} initialMode="register" onClose={() => setAuth(false)} />
    </section>
  );
}
