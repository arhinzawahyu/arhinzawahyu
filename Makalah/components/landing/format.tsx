const SPEC = [
  ["Margin atas", "4 cm"],
  ["Margin kiri", "4 cm"],
  ["Margin kanan", "3 cm"],
  ["Margin bawah", "3 cm"],
  ["Jenis huruf", "Times New Roman 12 pt"],
  ["Spasi baris", "1,5"],
  ["Perataan", "rata kanan-kiri"],
  ["Indentasi baris pertama", "1,27 cm"],
  ["Nomor halaman", "bawah, tengah"],
  ["Sitasi", "APA 7 / IEEE"],
  ["Ukuran kertas", "A4 210 × 297 mm"],
];

const PROOF = ["12 pt", "spasi 1,5", "rata kanan-kiri"];

export function Format() {
  return (
    <section id="format" className="border-t border-[color:var(--color-line)] bg-[var(--color-surface)]">
      <div className="mx-auto w-full max-w-[1240px] px-5 py-20 sm:px-6 lg:py-28">
        <p className="chip">Format</p>
        <div className="mt-5 grid gap-12 lg:grid-cols-12 lg:gap-x-14">
          <div className="lg:col-span-5">
            <p className="font-mono text-[clamp(2.9rem,8vw,5.2rem)] font-medium leading-none tracking-[-0.03em]">
              4·4·3·3
            </p>
            <p className="mt-3 text-[0.8rem] font-medium text-ink-muted">sentimeter</p>

            <h2 className="mt-7 max-w-[22ch] text-[clamp(1.7rem,3vw,2.3rem)] font-semibold leading-[1.1] tracking-[-0.02em]">
              Ukuran ini bukan selera. Ia yang diperiksa penguji.
            </h2>
            <p className="mt-4 max-w-[42ch] text-[0.98rem] leading-relaxed text-ink-soft">
              Semua angka di samping tertanam di template, bukan diingat lalu diketik ulang. Ubah satu
              kata, formatnya tetap pada tempatnya.
            </p>

            <ul className="mt-7 flex flex-wrap gap-2">
              {PROOF.map((p) => (
                <li key={p} className="chip">
                  {p}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <dl className="divide-y divide-[color:var(--color-line)] overflow-hidden rounded-2xl border border-[color:var(--color-line)] bg-white">
              {SPEC.map(([label, value]) => (
                <div key={label} className="flex items-baseline justify-between gap-6 px-5 py-3.5">
                  <dt className="text-[0.92rem] text-ink-soft">{label}</dt>
                  <dd className="font-mono text-[0.82rem] font-medium tabular-nums text-ink">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
