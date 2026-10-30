'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

type Block = {
  slug: string;
  role: string;
  tier: 'bph' | 'divisi';
  count: number;
  /** Narrative quotes for the pinned left column. */
  quotes: string[];
};

const bph: Block[] = [
  { slug: 'ketua', role: 'Ketua', tier: 'bph', count: 1, quotes: ['Mengarahkan Arah,', 'Menjaga Visi.'] },
  { slug: 'wakil', role: 'Wakil', tier: 'bph', count: 1, quotes: ['Sinergi Lintas Pilar,', 'Penggerak Eksekusi.'] },
  { slug: 'sekretaris', role: 'Sekretaris', tier: 'bph', count: 2, quotes: ['Presisi Administrasi,', 'Fondasi Tata Kelola.'] },
  { slug: 'bendahara', role: 'Bendahara', tier: 'bph', count: 2, quotes: ['Transparansi &', 'Akuntabilitas Sumber Daya.'] },
];

const divisi: Block[] = [
  { slug: 'keagamaan', role: 'Keagamaan', tier: 'divisi', count: 3, quotes: ['Pondasi Nilai,', 'Penyeimbang Karakter.'] },
  { slug: 'humed', role: 'Humed / Humas Media', tier: 'divisi', count: 5, quotes: ['Suara Organisasi,', 'Jembatan Informasi.'] },
  {
    slug: 'kesmas',
    role: 'Kesmas / Kesejahteraan Masyarakat',
    tier: 'divisi',
    count: 4,
    quotes: ['Empati Nyata,', 'Pendorong Kesejahteraan.'],
  },
  { slug: 'rdk', role: 'RDK / Riset dan Keilmuan', tier: 'divisi', count: 4, quotes: ['Pusat Inovasi &', 'Akselerasi Akademik.'] },
  {
    slug: 'ppsdm',
    role: 'PPSDM / Pengembangan Sumber Daya Mahasiswa',
    tier: 'divisi',
    count: 4,
    quotes: ['Kawah Candradimuka', 'Potensi & Kepemimpinan.'],
  },
];

const pad = (n: number) => String(n).padStart(2, '0');

/** Placeholder cut-out silhouette; swap for `next/image` once real portraits exist. */
function Portrait() {
  return (
    <svg viewBox="0 0 320 420" aria-hidden className="h-full w-full text-ink/[0.07]">
      <path
        fill="currentColor"
        d="M160 38a64 64 0 1 1 0 128 64 64 0 0 1 0-128Zm0 118c66 0 121 53 131 118 2 15 3 29 3 43v103H26V317c0-14 1-28 3-43 10-65 65-118 131-118Z"
      />
    </svg>
  );
}

function Connector() {
  return (
    <div
      aria-hidden
      data-path
      className="pointer-events-none absolute inset-y-5 left-4 w-px origin-top bg-gradient-to-b from-primary to-accent"
    />
  );
}

function Left({ block }: { block: Block }) {
  return (
    <div data-left className="md:w-[38%] md:shrink-0">
      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-muted">
        {block.tier === 'bph' ? 'Badan Pengurus Harian' : 'Divisi'}
      </p>
      <h3 className="mt-4 text-balance text-[clamp(1.9rem,3.6vw,3rem)] font-bold leading-[1.05] tracking-tight text-ink">
        {block.role}
      </h3>
      <p data-line className="mt-4 flex items-baseline gap-2 text-sm font-semibold text-primary">
        <span className="text-2xl font-bold tracking-tight">{pad(block.count)}</span> orang
      </p>
      <div className="mt-10 space-y-1">
        {block.quotes.map((quote) => (
          <p
            key={quote}
            data-line
            className="text-[clamp(1.4rem,2.6vw,2.15rem)] font-bold leading-[1.15] tracking-tight text-ink"
          >
            {quote}
          </p>
        ))}
      </div>
    </div>
  );
}

function BlockView({ block }: { block: Block }) {
  const short = block.role.split(' / ')[0] ?? block.role;
  const members = Array.from({ length: block.count }, (_, i) => i);
  const isBph = block.tier === 'bph';
  const width = block.count >= 5 ? 'w-16' : block.count >= 4 ? 'w-20' : 'w-20 sm:w-28';

  return (
    <article
      data-block
      className="shell relative py-16 md:flex md:h-[100svh] md:items-center md:gap-14 md:overflow-hidden md:py-0 md:pt-20"
    >
      <Left block={block} />

      <div data-right className={`mt-10 md:mt-0 md:flex-1 ${isBph ? '' : 'relative'}`}>
        {!isBph && block.count > 1 && <Connector />}

        {isBph ? (
          <div className={`flex items-end gap-6 ${block.count > 1 ? '' : 'justify-center'}`}>
            {members.map((i) => (
              <div key={i} data-item className="relative flex min-w-0 flex-1 flex-col justify-end">
                <span
                  aria-hidden
                  data-ghost
                  className="pointer-events-none absolute inset-x-0 top-0 text-center text-[clamp(2.5rem,7vw,5.5rem)] font-black leading-[0.82] tracking-tighter text-ink/[0.06]"
                >
                  {pad(i + 1)}
                  {block.count === 1 && <span className="block">{short.toUpperCase()}</span>}
                </span>
                <div
                  data-portrait
                  className="relative mx-auto mt-[clamp(2.5rem,7vw,5rem)] h-[42vh] w-full min-h-[240px] max-w-[340px]"
                >
                  <Portrait />
                </div>
                <div data-line className="mx-auto w-full max-w-[340px] pt-4 text-center">
                  <p className="text-lg font-bold tracking-tight text-ink">
                    {block.count > 1 ? `Anonim ${short} ${i + 1}` : `Anonim ${short}`}
                  </p>
                  <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-muted">
                    {short} · {pad(i + 1)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="relative">
            {members.map((i) => (
              <article key={i} data-item className="relative py-5">
                <span
                  aria-hidden
                  className={`absolute left-3 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full ${
                    i % 2 === 0 ? 'bg-primary' : 'bg-accent'
                  }`}
                />
                <div className="flex items-center gap-5 pl-10">
                  <div data-portrait className={`${width} shrink-0`}>
                    <div className="aspect-[3/4] w-full">
                      <Portrait />
                    </div>
                  </div>
                  <div data-line className="min-w-0">
                    <p className="truncate text-[clamp(1.2rem,2.4vw,1.9rem)] font-bold tracking-tight text-ink">
                      Anonim {short} {i + 1}
                    </p>
                    <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-muted">
                      Anggota {pad(i + 1)}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

export default function Structure() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    const blocks = gsap.utils.toArray<HTMLElement>('[data-block]', el);

    mm.add('(min-width: 768px)', () => {
      blocks.forEach((blockEl) => {
        const right = blockEl.querySelector<HTMLElement>('[data-right]');
        const lines = blockEl.querySelectorAll('[data-line]');
        const portraits = blockEl.querySelectorAll('[data-portrait]');
        const paths = blockEl.querySelectorAll('[data-path]');
        const ghosts = blockEl.querySelectorAll('[data-ghost]');

        const dist = () => Math.max(0, (right?.scrollHeight ?? 0) - window.innerHeight + 160);
        const travel = () => Math.max(dist(), window.innerHeight * 0.55);

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: blockEl,
            start: 'top top',
            end: () => `+=${travel()}`,
            pin: true,
            scrub: 0.5,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        tl.fromTo(lines, { opacity: 0.15, y: 14 }, { opacity: 1, y: 0, stagger: 0.08, duration: 0.25, ease: 'none' }, 0);
        if (right) tl.to(right, { y: () => -dist(), ease: 'none', duration: 1 }, 0);
        if (ghosts.length) tl.to(ghosts, { yPercent: -16, ease: 'none', duration: 1 }, 0);
        if (paths.length)
          tl.fromTo(paths, { scaleY: 0 }, { scaleY: 1, ease: 'none', duration: 1 }, 0);

        portraits.forEach((portrait, i) => {
          tl.fromTo(
            portrait,
            { clipPath: 'inset(100% 0% 0% 0%)' },
            { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.32, ease: 'power2.out' },
            i * (0.55 / Math.max(portraits.length, 1)),
          );
        });
      });
    });

    // Mobile: stacked flow, one-shot reveals as each piece enters.
    mm.add('(max-width: 767px)', () => {
      blocks.forEach((blockEl) => {
        gsap.fromTo(
          blockEl.querySelectorAll('[data-portrait]'),
          { clipPath: 'inset(100% 0% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 0.9,
            ease: 'power3.out',
            stagger: 0.08,
            scrollTrigger: { trigger: blockEl, start: 'top 82%', once: true },
          },
        );
        gsap.fromTo(
          blockEl.querySelectorAll('[data-line]'),
          { opacity: 0.15, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: 'power2.out',
            stagger: 0.06,
            scrollTrigger: { trigger: blockEl, start: 'top 78%', once: true },
          },
        );
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section id="struktur" className="bg-white">
      <div ref={root}>
        <div className="shell pt-20 md:pt-28">
          <h2 className="max-w-2xl text-title font-bold">Struktur pengurus</h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-muted">
            Nama ditampilkan anonim sampai pelantikan periode berjalan.
          </p>
        </div>

        <div className="mt-12 md:mt-20">
          {bph.map((block) => (
            <BlockView key={block.slug} block={block} />
          ))}
          {divisi.map((block) => (
            <BlockView key={block.slug} block={block} />
          ))}
        </div>
      </div>
    </section>
  );
}
