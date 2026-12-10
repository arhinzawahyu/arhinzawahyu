"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { X } from "@phosphor-icons/react";
import { programKerja } from "@/data/forkomContent";
import type {
  DivisiSlug,
  FilterState,
  ProgramKerjaItem,
  ProgramStatus,
} from "@/types/forkom";

const filterDivisi: Array<{ slug: DivisiSlug; label: string }> = [
  { slug: "semua", label: "Semua Program" },
  { slug: "rdk", label: "Divisi RDK" },
  { slug: "psdm", label: "Kaderisasi" },
  { slug: "humas-advokasi", label: "Advokasi dan Humas" },
  { slug: "bph", label: "Pengurus Harian" },
];

const filterStatus: Array<{ value: ProgramStatus | "semua"; label: string }> = [
  { value: "semua", label: "Semua Status" },
  { value: "Terlaksana", label: "Terlaksana" },
  { value: "Berjalan", label: "Berjalan" },
  { value: "Terjadwal", label: "Terjadwal" },
];

const statusStyle: Record<ProgramStatus, string> = {
  Terlaksana: "bg-cobalt/10 text-cobalt border-cobalt/20",
  Berjalan: "bg-electric/10 text-electric border-electric/20",
  Terjadwal: "bg-hairline text-ink-soft border-hairline",
};

export function ProgramKerjaSection() {
  const [filter, setFilter] = useState<FilterState>({ divisi: "semua", status: "semua" });
  const [selected, setSelected] = useState<ProgramKerjaItem | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);

  const hasil = useMemo(
    () =>
      programKerja.filter(
        (item) =>
          (filter.divisi === "semua" || item.divisiSlug === filter.divisi) &&
          (filter.status === "semua" || item.status === filter.status),
      ),
    [filter],
  );

  // Program pertama menjadi sorotan berukuran penuh; sisanya daftar ringkas.
  const [utama, ...sisanya] = hasil;

  const closeDialog = useCallback(() => {
    setSelected(null);
    returnFocusRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!selected) return;
    const dialog = dialogRef.current;
    const focusables = dialog?.querySelectorAll<HTMLElement>(
      "button, a, [tabindex]:not([tabindex='-1'])",
    );
    focusables?.[0]?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeDialog();
        return;
      }
      if (event.key !== "Tab" || !focusables || focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [selected, closeDialog]);

  const resetFilter = () => setFilter({ divisi: "semua", status: "semua" });

  return (
    <section
      id="program-kerja"
      aria-labelledby="judul-program-kerja"
      className="border-b border-hairline bg-muted py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1180px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-8 border-b border-hairline pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2
              id="judul-program-kerja"
              className="max-w-[26ch] font-display text-[clamp(2rem,4vw,2.75rem)] font-extrabold leading-[1.15] tracking-[-0.025em] text-ink"
            >
              Agenda yang sedang dan akan dijalankan
            </h2>
            <p className="mt-4 max-w-[52ch] text-[16px] leading-[1.7] text-ink-soft">
              Enam program lintas divisi pada periode 2026. Status mengikuti
              laporan pelaksanaan, bukan target awal.
            </p>
          </div>

          <div className="flex flex-col gap-5">
            <div>
              <p className="mb-2 text-[12px] font-medium text-ink-soft">Divisi</p>
              <div className="flex flex-wrap gap-2" role="group" aria-label="Filter divisi">
                {filterDivisi.map((item) => (
                  <button
                    key={item.slug}
                    type="button"
                    aria-pressed={filter.divisi === item.slug}
                    onClick={() => setFilter((prev) => ({ ...prev, divisi: item.slug }))}
                    className={`inline-flex min-h-[44px] cursor-pointer items-center rounded-[6px] border px-3.5 text-[13px] font-medium transition-colors ${
                      filter.divisi === item.slug
                        ? "border-cobalt bg-cobalt text-white"
                        : "border-hairline bg-canvas text-ink-soft hover:border-ink-soft/40 hover:text-ink"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-2 text-[12px] font-medium text-ink-soft">Status</p>
              <div className="flex flex-wrap gap-2" role="group" aria-label="Filter status">
                {filterStatus.map((item) => (
                  <button
                    key={item.value}
                    type="button"
                    aria-pressed={filter.status === item.value}
                    onClick={() => setFilter((prev) => ({ ...prev, status: item.value }))}
                    className={`inline-flex min-h-[44px] cursor-pointer items-center rounded-[6px] border px-3.5 text-[13px] font-medium transition-colors ${
                      filter.status === item.value
                        ? "border-violet bg-violet text-white"
                        : "border-hairline bg-canvas text-ink-soft hover:border-ink-soft/40 hover:text-ink"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <p aria-live="polite" className="mt-6 font-mono text-[12px] text-ink-soft">
          {hasil.length} program ditampilkan
        </p>

        {hasil.length === 0 ? (
          <div className="mt-8 rounded-[16px] border border-dashed border-hairline bg-canvas px-6 py-14 text-center">
            <p className="font-display text-lg font-bold text-ink">
              Tidak ada program pada kombinasi filter ini
            </p>
            <p className="mx-auto mt-2 max-w-[44ch] text-[14px] leading-relaxed text-ink-soft">
              Kombinasi divisi dan status yang dipilih belum punya agenda
              terdaftar pada periode 2026.
            </p>
            <button
              type="button"
              onClick={resetFilter}
              className="mt-6 inline-flex min-h-[44px] cursor-pointer items-center rounded-[12px] bg-cobalt px-5 text-sm font-semibold text-white hover:bg-electric"
            >
              Atur Ulang Filter
            </button>
          </div>
        ) : null}

        {utama ? (
          <article className="mt-8 rounded-[16px] border border-hairline bg-card p-6 sm:p-10">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-[6px] bg-cobalt px-2 py-1 font-mono text-[10px] text-white">
                {utama.code}
              </span>
              <span
                className={`rounded-[6px] border px-2 py-1 text-[10px] font-medium ${statusStyle[utama.status]}`}
              >
                {utama.status.toUpperCase()}
              </span>
              <span className="font-mono text-[11px] text-ink-soft">
                {utama.divisiLabel} / {utama.periode}
              </span>
            </div>

            <h3 className="mt-5 max-w-[30ch] font-display text-[clamp(1.5rem,3vw,2.25rem)] font-extrabold leading-[1.2] tracking-[-0.02em] text-ink">
              {utama.title}
            </h3>
            <p className="mt-4 max-w-[62ch] text-[16.5px] leading-[1.7] text-ink-soft">
              {utama.ringkas}
            </p>

            <dl className="mt-8 grid grid-cols-1 gap-6 border-t border-hairline pt-6 sm:grid-cols-2">
              <div>
                <dt className="text-[12px] font-medium text-ink-soft">Latar belakang</dt>
                <dd className="mt-2 text-[15px] leading-[1.7] text-ink">
                  {utama.latarBelakang}
                </dd>
              </div>
              <div>
                <dt className="text-[12px] font-medium text-ink-soft">Luaran</dt>
                <dd className="mt-2 text-[15px] leading-[1.7] text-ink">
                  {utama.luaran}
                </dd>
              </div>
            </dl>

            <button
              type="button"
              onClick={(event) => {
                returnFocusRef.current = event.currentTarget;
                setSelected(utama);
              }}
              aria-haspopup="dialog"
              className="mt-8 inline-flex min-h-[44px] cursor-pointer items-center rounded-[12px] border border-ink/15 bg-card px-5 text-[13px] font-semibold text-ink transition-colors hover:border-cobalt hover:text-cobalt"
            >
              Baca rincian program
            </button>
          </article>
        ) : null}

        {sisanya.length > 0 ? (
          <ul className="mt-4 divide-y divide-hairline border-t border-hairline">
            {sisanya.map((item) => (
              <li
                key={item.id}
                className="grid grid-cols-1 gap-3 py-6 md:grid-cols-12 md:items-center md:gap-6"
              >
                <div className="md:col-span-2">
                  <p className="font-mono text-[11px] text-ink-soft">{item.code}</p>
                </div>
                <div className="md:col-span-6">
                  <h3 className="font-display text-[18px] font-bold leading-snug tracking-[-0.01em] text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[15px] leading-[1.65] text-ink-soft">{item.ringkas}</p>
                </div>
                <div className="md:col-span-2">
                  <span
                    className={`inline-flex rounded-[6px] border px-2 py-1 text-[10px] font-medium ${statusStyle[item.status]}`}
                  >
                    {item.status.toUpperCase()}
                  </span>
                  <p className="mt-2 font-mono text-[11px] text-ink-soft">{item.periode}</p>
                </div>
                <div className="md:col-span-2 md:text-right">
                  <button
                    type="button"
                    onClick={(event) => {
                      returnFocusRef.current = event.currentTarget;
                      setSelected(item);
                    }}
                    aria-haspopup="dialog"
                    className="inline-flex min-h-[44px] cursor-pointer items-center rounded-[12px] px-3 text-[13px] font-semibold text-cobalt underline decoration-cobalt/30 underline-offset-4 hover:decoration-cobalt"
                  >
                    Baca rincian program
                  </button>
                </div>
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      {selected ? (
        <div
          className="fixed inset-0 z-[80] flex items-end justify-center p-0 sm:items-center sm:p-6"
          role="presentation"
        >
          <button
            type="button"
            tabIndex={-1}
            aria-hidden="true"
            onClick={closeDialog}
            className="absolute inset-0 h-full w-full cursor-default bg-navy/65"
          />
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="judul-detail-program"
            className="relative z-10 max-h-[88vh] w-full max-w-[720px] overflow-y-auto rounded-t-[24px] border border-hairline bg-card p-6 sm:rounded-[24px] sm:p-8"
          >
            <div className="flex items-start justify-between gap-6">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-[6px] bg-cobalt px-2 py-1 font-mono text-[10px] text-white">
                    {selected.code}
                  </span>
                  <span
                    className={`rounded-[6px] border px-2 py-1 text-[10px] font-medium ${statusStyle[selected.status]}`}
                  >
                    {selected.status.toUpperCase()}
                  </span>
                  <span className="font-mono text-[11px] text-ink-soft">{selected.periode}</span>
                </div>
                <h3
                  id="judul-detail-program"
                  className="mt-3 font-display text-[24px] font-extrabold leading-[1.15] tracking-[-0.02em] text-ink"
                >
                  {selected.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={closeDialog}
                aria-label="Tutup detail program"
                className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-[12px] border border-hairline bg-canvas text-ink hover:bg-hairline"
              >
                <X size={18} weight="bold" aria-hidden="true" />
              </button>
            </div>

            <dl className="mt-6 grid grid-cols-1 gap-3 border-y border-hairline py-4 sm:grid-cols-2">
              <div>
                <dt className="font-mono text-[10px] text-ink-soft">PENANGGUNG JAWAB</dt>
                <dd className="mt-1 text-[15px] font-medium text-ink">{selected.penanggungJawab}</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] text-ink-soft">LUARAN</dt>
                <dd className="mt-1 text-[15px] font-medium text-ink">{selected.luaran}</dd>
              </div>
            </dl>

            <div className="mt-6">
              <h4 className="font-display text-[16px] font-bold text-ink">Latar belakang</h4>
              <p className="mt-2 text-[15px] leading-[1.7] text-ink-soft">{selected.latarBelakang}</p>
            </div>

            <div className="mt-6">
              <h4 className="font-display text-[16px] font-bold text-ink">Tujuan terukur</h4>
              <ul className="mt-2 space-y-2">
                {selected.tujuan.map((tujuan) => (
                  <li key={tujuan} className="flex gap-3 text-[15px] leading-[1.65] text-ink-soft">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet"
                    />
                    {tujuan}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <h4 className="font-display text-[16px] font-bold text-ink">Linimasa pelaksanaan</h4>
              <ol className="mt-2">
                {selected.tahapan.map((tahap) => (
                  <li
                    key={tahap.label}
                    className="flex flex-wrap items-baseline justify-between gap-2 border-b border-hairline py-2.5 last:border-0"
                  >
                    <span className="text-[15px] text-ink">{tahap.label}</span>
                    <span className="font-mono text-[11px] text-ink-soft">{tahap.waktu}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
