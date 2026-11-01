"use client";

import { useState } from "react";

type Key = "font" | "spacing" | "align" | "indent" | "cite" | "paper";

const SPEC: { key: Key; label: string; value: string }[] = [
  { key: "font", label: "Jenis huruf", value: "Times New Roman 12 pt" },
  { key: "spacing", label: "Spasi baris", value: "1,5" },
  { key: "align", label: "Perataan", value: "rata kanan-kiri" },
  { key: "indent", label: "Indentasi", value: "1,27 cm" },
  { key: "cite", label: "Sitasi", value: "APA 7 / IEEE" },
  { key: "paper", label: "Kertas", value: "A4 210 × 297 mm" },
];

const LEFT = 40;
const TOP = 40;
const WIDTH = 140;
const BOTTOM = 267;

function Diagram({ focus }: { focus: Key | null }) {
  const on = (k: Key) => focus === k;
  const ink = (k: Key) =>
    focus === null ? "rgba(39,35,67,0.28)" : on(k) ? "var(--color-brand)" : "rgba(39,35,67,0.1)";

  const gap = on("spacing") ? 19 : 13.5;
  const lines: number[] = [];
  for (let y = TOP + 16 + gap; y < BOTTOM - (on("cite") ? 34 : 8); y += gap) lines.push(y);

  return (
    <svg viewBox="0 0 210 297" className="mt-12 w-full max-w-[230px]" role="img" aria-label="Diagram tata letak halaman A4">
      <rect
        x={1}
        y={1}
        width={208}
        height={295}
        fill="white"
        stroke={ink("paper")}
        strokeWidth={on("paper") ? 2 : 1}
      />

      {lines.map((y, i) => {
        const first = on("indent") && i === 0;
        const indent = first ? 12.7 : 0;
        return (
          <line
            key={y}
            x1={LEFT + indent}
            x2={LEFT + WIDTH - (i === lines.length - 1 ? 34 : 0)}
            y1={y}
            y2={y}
            stroke={first ? "var(--color-brand)" : ink("font")}
            strokeWidth={on("font") || first ? 3 : 2}
            strokeLinecap="round"
          />
        );
      })}

      {on("align") && (
        <>
          <line x1={LEFT} x2={LEFT} y1={TOP + 14} y2={BOTTOM - 6} stroke="var(--color-brand)" strokeWidth={2} />
          <line
            x1={LEFT + WIDTH}
            x2={LEFT + WIDTH}
            y1={TOP + 14}
            y2={BOTTOM - 6}
            stroke="var(--color-brand)"
            strokeWidth={2}
          />
        </>
      )}

      <g stroke={ink("cite")} strokeWidth={on("cite") ? 2 : 1.5} strokeLinecap="round">
        <line x1={LEFT} x2={LEFT + WIDTH - 24} y1={BOTTOM - 24} y2={BOTTOM - 24} />
        <line x1={LEFT + 12.7} x2={LEFT + WIDTH - 48} y1={BOTTOM - 18} y2={BOTTOM - 18} />
      </g>

      <g stroke={focus === null ? "rgba(39,35,67,0.2)" : "rgba(39,35,67,0.08)"} strokeWidth={1}>
        <line x1={LEFT} x2={LEFT} y1={TOP - 8} y2={BOTTOM + 8} />
        <line x1={LEFT + WIDTH} x2={LEFT + WIDTH} y1={TOP - 8} y2={BOTTOM + 8} />
        <line x1={LEFT - 8} x2={LEFT + WIDTH + 8} y1={TOP} y2={TOP} />
        <line x1={LEFT - 8} x2={LEFT + WIDTH + 8} y1={BOTTOM} y2={BOTTOM} />
      </g>
    </svg>
  );
}

export function Format() {
  const [focus, setFocus] = useState<Key | null>(null);

  return (
    <section id="format" className="border-t border-[color:var(--color-line)] bg-[var(--color-surface)]">
      <div className="mx-auto w-full max-w-[1240px] px-6 py-28 sm:px-8 lg:py-40">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-x-16">
          <div className="lg:col-span-5">
            <p className="font-mono text-[clamp(3.2rem,9vw,6rem)] font-medium leading-[0.85] tracking-[-0.03em]">
              4·4·3·3
            </p>
            <p className="mt-4 font-mono text-[0.72rem] uppercase tracking-[0.14em] text-ink-muted">
              sentimeter
            </p>

            <h2 className="mt-12 max-w-[16ch] text-[clamp(1.8rem,3.2vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.03em]">
              Angka ini yang diperiksa penguji.
            </h2>

            <Diagram focus={focus} />
          </div>

          <div className="lg:col-span-6 lg:col-start-7 lg:self-end">
            <div className="border-t border-[color:var(--color-line)]">
              {SPEC.map((s) => {
                const active = focus === s.key;
                return (
                  <button
                    key={s.key}
                    type="button"
                    onClick={() => setFocus(s.key)}
                    onPointerEnter={(e) => e.pointerType === "mouse" && setFocus(s.key)}
                    onPointerLeave={(e) => e.pointerType === "mouse" && setFocus(null)}
                    onBlur={() => setFocus(null)}
                    aria-pressed={active}
                    className="flex w-full cursor-pointer items-baseline justify-between gap-8 border-b border-[color:var(--color-line)] py-4 text-left"
                  >
                    <span
                      className={`text-[0.95rem] transition-colors duration-200 ${
                        active ? "text-ink" : "text-ink-soft"
                      }`}
                    >
                      {s.label}
                    </span>
                    <span
                      className={`font-mono text-[0.8rem] tabular-nums transition-colors duration-200 ${
                        active ? "text-[var(--color-brand)]" : "text-ink"
                      }`}
                    >
                      {s.value}
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="mt-6 text-[0.88rem] leading-6 text-ink-muted">
              Ketuk satu baris.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
