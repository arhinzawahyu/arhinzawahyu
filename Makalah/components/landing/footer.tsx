"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Mark } from "./nav";

export function Footer() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("mk-motion") === "reduce";
    setReduced(stored);
    document.documentElement.dataset.motion = stored ? "reduce" : "full";
  }, []);

  function toggle() {
    const next = !reduced;
    setReduced(next);
    localStorage.setItem("mk-motion", next ? "reduce" : "full");
    document.documentElement.dataset.motion = next ? "reduce" : "full";
  }

  return (
    <footer className="border-t border-[color:var(--color-line)] bg-[var(--color-surface)]">
      <div className="mx-auto grid w-full max-w-[1240px] gap-10 px-5 py-14 sm:px-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Link href="/" className="flex items-center gap-2.5">
            <Mark size={24} />
            <span className="text-[1.05rem] font-semibold tracking-[-0.02em]">Makalahin</span>
          </Link>
          <p className="mt-3 max-w-[36ch] text-[0.92rem] leading-relaxed text-ink-soft">
            Generator makalah berstandar nasional: PUEBI/EYD V, margin 4-4-3-3, sitasi APA 7, ekspor
            PDF siap cetak.
          </p>
          <p className="chip mt-5 font-mono uppercase tracking-[0.06em] text-ink">
            <span className="size-1.5 rounded-full bg-[var(--color-brand)]" aria-hidden />
            semua sistem normal
          </p>
        </div>

        <nav aria-label="Tautan produk" className="lg:col-span-3">
          <h2 className="label">Produk</h2>
          <ul className="mt-3 space-y-2 text-[0.92rem] text-ink-soft">
            <li>
              <a className="hover:text-ink" href="#cara-kerja">
                Cara kerja
              </a>
            </li>
            <li>
              <a className="hover:text-ink" href="#format">
                Ukuran format
              </a>
            </li>
            <li>
              <a className="hover:text-ink" href="#harga">
                Harga
              </a>
            </li>
            <li>
              <Link className="hover:text-ink" href="/dashboard">
                Workspace
              </Link>
            </li>
          </ul>
        </nav>

        <div className="lg:col-span-4">
          <h2 className="label">Preferensi</h2>
          <div className="mt-3 flex items-center justify-between gap-4 rounded-xl border border-[color:var(--color-line)] bg-white px-3.5 py-3">
            <div>
              <p className="text-[0.9rem] font-semibold">Kurangi gerak</p>
              <p className="mt-0.5 text-[0.78rem] text-ink-muted">
                Hentikan scrollytelling dan animasi kertas.
              </p>
            </div>
            <button
              type="button"
              onClick={toggle}
              role="switch"
              aria-checked={reduced}
              className="relative h-[30px] w-[54px] shrink-0 rounded-full border border-[color:var(--color-line)] bg-white transition-colors"
              aria-label="Kurangi gerak"
            >
              <span
                className="absolute top-[3px] grid size-[22px] place-items-center rounded-full bg-ink text-white transition-all duration-200"
                style={{ left: reduced ? 28 : 3 }}
              >
                <i aria-hidden className={reduced ? "ri-pause-mini-line text-[13px]" : "ri-play-mini-line text-[13px]"} />
              </span>
            </button>
          </div>
          <p className="mt-3 text-[0.82rem] leading-relaxed text-ink-muted">
            Butuh bantuan format? Kirim contoh halaman ke{" "}
            <a className="font-semibold text-ink underline underline-offset-2" href="mailto:halo@makalahin.id">
              halo@makalahin.id
            </a>
            .
          </p>
        </div>
      </div>

      <div className="border-t border-[color:var(--color-line)]">
        <div className="mx-auto flex w-full max-w-[1240px] flex-wrap items-center justify-between gap-2 px-5 py-5 sm:px-6">
          <p className="meta">© 2026 Makalahin</p>
          <p className="meta">dibuat untuk mahasiswa indonesia</p>
        </div>
      </div>
    </footer>
  );
}
