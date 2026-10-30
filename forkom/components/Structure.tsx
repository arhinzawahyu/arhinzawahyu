'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

type Anim = 'pin' | 'parallax' | 'split' | 'float' | 'tri' | 'hscroll' | 'bento' | 'node' | 'cascade';

type Block = {
  role: string;
  /** Large statement under the role; also the pinned reveal text. */
  caption: string;
  count: number;
  anim: Anim;
};

const bph: Block[] = [
  { role: 'Ketua', caption: 'Mengarahkan Arah, Menjaga Visi.', count: 1, anim: 'pin' },
  { role: 'Wakil', caption: 'Sinergi Lintas Pilar, Penggerak Eksekusi.', count: 1, anim: 'parallax' },
  { role: 'Sekretaris', caption: 'Presisi Administrasi, Fondasi Tata Kelola.', count: 2, anim: 'split' },
  { role: 'Bendahara', caption: 'Transparansi & Akuntabilitas Sumber Daya.', count: 2, anim: 'float' },
];

const divisions: Block[] = [
  { role: 'Keagamaan', caption: 'Pondasi Nilai, Penyeimbang Karakter.', count: 3, anim: 'tri' },
  { role: 'Humed / Humas Media', caption: 'Suara Organisasi, Jembatan Informasi.', count: 5, anim: 'hscroll' },
  { role: 'Kesmas / Kesejahteraan Masyarakat', caption: 'Empati Nyata, Pendorong Kesejahteraan.', count: 4, anim: 'bento' },
  { role: 'RDK / Riset dan Keilmuan', caption: 'Pusat Inovasi & Akselerasi Akademik.', count: 4, anim: 'node' },
  { role: 'PPSDM / Pusat Pengembangan Sumber Daya Mahasiswa', caption: 'Kawah Candradimuka Potensi & Kepemimpinan.', count: 4, anim: 'cascade' },
];

const layout: Record<Anim, string> = {
  pin: 'mx-auto w-full max-w-sm',
  parallax: 'mx-auto w-full max-w-sm',
  split: 'grid gap-4 sm:grid-cols-2 md:gap-6 md:max-w-2xl',
  float: 'grid gap-4 sm:grid-cols-2 md:gap-6 md:max-w-2xl',
  tri: 'grid gap-4 sm:grid-cols-3 md:gap-6',
  hscroll: 'flex gap-4 md:gap-6',
  bento: 'grid gap-4 sm:grid-cols-2 md:gap-6',
  node: 'grid gap-4 sm:grid-cols-2 md:gap-6',
  cascade: 'grid gap-4 sm:grid-cols-2 md:gap-6',
};

const cardWidth: Record<Anim, string> = {
  pin: '',
  parallax: '',
  split: '',
  float: '',
  tri: '',
  hscroll: 'w-[78%] shrink-0 snap-start sm:w-[46%] md:w-[280px]',
  bento: '',
  node: '',
  cascade: '',
};

function PersonCard({ role, index, total, className }: { role: string; index: number; total: number; className?: string }) {
  const short = role.split(' / ')[0];
  const name = total > 1 ? `Anonim ${short} ${index + 1}` : `Anonim ${short}`;

  return (
    <article
      data-item
      className={`group rounded-2xl border border-line bg-white transition-[border-color,box-shadow] duration-300 hover:border-primary/40 hover:shadow-[0_18px_40px_-30px_rgba(14,98,196,0.5)] ${className ?? ''}`}
    >
      <div className="flex h-full items-center gap-4 p-5 transition-transform duration-300 ease-out group-hover:scale-[1.02]">
        <span
          className={`grid h-12 w-12 place-items-center rounded-full text-sm font-bold ${
            index % 2 === 0 ? 'bg-primary-soft text-primary-dark' : 'bg-accent-soft text-accent'
          }`}
        >
          {String(index + 1).padStart(2, '0')}
        </span>
        <p className="text-base font-bold tracking-tight text-ink">{name}</p>
      </div>
    </article>
  );
}

function BlockView({ block }: { block: Block }) {
  const people = Array.from({ length: block.count }, (_, i) => i);
  const isStage = block.anim === 'pin' || block.anim === 'parallax';
  const isTrack = block.anim === 'hscroll';
  const isNode = block.anim === 'node';

  return (
    <div
      data-anim={block.anim}
      className={
        block.anim === 'pin'
          ? 'relative flex min-h-[100svh] flex-col justify-center py-16'
          : block.anim === 'hscroll'
            ? 'relative flex flex-col justify-center py-16 md:min-h-[100svh] md:py-24'
            : isStage
              ? 'relative flex flex-col justify-center py-16 md:py-24'
              : 'relative py-16 md:py-24'
      }
    >
      <div className="shell">
        <div className={`mb-8 flex flex-col gap-3 md:mb-12 ${isStage ? 'items-center text-center' : ''}`}>
          <h4 className="text-sm font-semibold text-ink-muted">{block.role}</h4>
          {block.anim === 'pin' ? (
            <p className="max-w-3xl text-balance text-[clamp(1.75rem,4.2vw,3rem)] font-bold leading-[1.1] tracking-tight text-ink">
              {block.caption.split(' ').map((word, i) => (
                <span key={`${word}-${i}`} className="reveal-word mr-[0.25em]">
                  {word}
                </span>
              ))}
            </p>
          ) : (
            <p className={`text-xl font-bold tracking-tight text-ink md:text-2xl ${isStage ? 'max-w-xl' : ''}`}>
              {block.caption}
            </p>
          )}
        </div>

        <div data-track-mask={isTrack ? '' : undefined} className={isTrack ? 'md:overflow-hidden' : ''}>
          <div
            data-track={isTrack ? '' : undefined}
            className={`${layout[block.anim]} ${isNode ? 'relative isolate' : ''} ${isTrack ? 'snap-x snap-mandatory overflow-x-auto pb-3 md:snap-none md:overflow-visible md:pb-0' : ''}`}
          >
            {isNode && (
              <span
                aria-hidden
                data-line
                className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 hidden h-px origin-left bg-gradient-to-r from-primary/45 via-primary/15 to-accent/45 md:block"
              />
            )}
            {people.map((i) => (
              <PersonCard
                key={i}
                role={block.role}
                index={i}
                total={block.count}
                className={`${cardWidth[block.anim]} ${block.anim === 'tri' && i === 1 ? 'md:-mt-8' : ''}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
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

    const ctx = gsap.context(() => {
      const block = (anim: Anim) => el.querySelector<HTMLElement>(`[data-anim="${anim}"]`);
      const items = (anim: Anim) => gsap.utils.toArray<HTMLElement>(`[data-anim="${anim}"] [data-item]`);

      const reveal = (anim: Anim, from: gsap.TweenVars) => {
        const trigger = block(anim);
        if (!trigger) return;
        gsap.fromTo(items(anim), from, {
          x: 0,
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: { trigger, start: 'top 80%', once: true },
        });
      };

      // Ketua — pinned card, statement lights up word by word.
      const pin = block('pin');
      if (pin) {
        gsap
          .timeline({
            scrollTrigger: {
              trigger: pin,
              start: 'top top',
              end: '+=80%',
              pin: true,
              scrub: 0.5,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          })
          .fromTo(
            pin.querySelectorAll('.reveal-word'),
            { opacity: 0.2 },
            { opacity: 1, stagger: 0.07, ease: 'none', duration: 0.6 },
            0,
          )
          .from(items('pin'), { y: 56, opacity: 0, duration: 0.6, ease: 'power2.out' }, 0.2);
      }

      // Wakil — parallax overlay drift.
      const parallax = block('parallax');
      if (parallax) {
        gsap.fromTo(
          items('parallax'),
          { yPercent: 20, scale: 0.94 },
          {
            yPercent: -20,
            scale: 1,
            ease: 'none',
            scrollTrigger: { trigger: parallax, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
          },
        );
      }

      reveal('split', { x: (i: number) => (i % 2 ? 90 : -90), opacity: 0 });
      reveal('float', { y: 80, opacity: 0 });
      reveal('bento', { y: 48, opacity: 0 });
      reveal('cascade', { x: -48, opacity: 0 });
      reveal('node', { y: 48, opacity: 0 });
      reveal('hscroll', { y: 40, opacity: 0 });

      // Keagamaan — centre card sits higher.
      const tri = block('tri');
      if (tri) {
        gsap.fromTo(
          items('tri'),
          { y: 64, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.12,
            ease: 'power3.out',
            scrollTrigger: { trigger: tri, start: 'top 80%', once: true },
          },
        );
      }

      // RDK — tech-node connector draws itself.
      const node = block('node');
      if (node) {
        gsap.fromTo(
          node.querySelectorAll('[data-line]'),
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: { trigger: node, start: 'top 70%', end: 'bottom 70%', scrub: 0.5 },
          },
        );
      }

      // Humed — horizontal track pinned on desktop, native snap scroll on mobile.
      mm.add('(min-width: 768px)', () => {
        const wrap = block('hscroll');
        const mask = wrap?.querySelector<HTMLElement>('[data-track-mask]');
        const track = wrap?.querySelector<HTMLElement>('[data-track]');
        if (!wrap || !mask || !track) return;
        const distance = () => track.scrollWidth - mask.clientWidth;
        if (distance() <= 0) return;
        gsap.to(track, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: wrap,
            start: 'top top',
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.5,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });
      });
    }, el);

    return () => {
      mm.revert();
      ctx.revert();
    };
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

        <div className="mt-10 md:mt-14">
          <div className="shell">
            <h3 className="border-t border-line pt-8 text-2xl font-bold tracking-tight text-ink">
              Badan pengurus harian
            </h3>
          </div>
          {bph.map((block) => (
            <BlockView key={block.anim} block={block} />
          ))}

          <div className="shell">
            <h3 className="border-t border-line pt-8 text-2xl font-bold tracking-tight text-ink">Divisi</h3>
          </div>
          {divisions.map((block) => (
            <BlockView key={block.anim} block={block} />
          ))}
        </div>
      </div>
    </section>
  );
}
