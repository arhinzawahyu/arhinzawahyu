'use client';

import Image from 'next/image';
import { useCallback, useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import { IconArrow, IconArrowLeft } from './Icons';
import type { WorkProgram } from '@/lib/content';

/** Full-width hero photo slider with caption overlay, autoplay, drag/swipe, arrows and dots. */
export default function HeroSlider({ programs }: { programs: WorkProgram[] }) {
  const [viewport, embla] = useEmblaCarousel({ loop: true, align: 'start' }, [
    Autoplay({ delay: 4800, stopOnInteraction: false, stopOnMouseEnter: true }),
  ]);
  const [selected, setSelected] = useState(0);

  const scrollTo = useCallback((i: number) => embla?.scrollTo(i), [embla]);

  useEffect(() => {
    if (!embla) return;
    const sync = () => setSelected(embla.selectedScrollSnap());
    sync();
    embla.on('select', sync).on('reInit', sync);
    return () => {
      embla.off('select', sync).off('reInit', sync);
    };
  }, [embla]);

  return (
    <div>
      <div
        className="overflow-hidden rounded-[1.75rem] bg-primary-soft md:rounded-[2rem]"
        ref={viewport}
        aria-roledescription="carousel"
        aria-label="Sorotan program kerja"
      >
        <div className="flex touch-pan-y">
          {programs.map((p, i) => (
            <div
              key={p.slug}
              className="relative aspect-[4/5] min-w-0 shrink-0 grow-0 basis-full sm:aspect-[16/10] md:aspect-[16/7]"
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} dari ${programs.length}: ${p.title}`}
            >
              <Image
                src={p.image}
                alt={`Foto kegiatan ${p.title}`}
                fill
                sizes="(max-width: 768px) 100vw, 76rem"
                className="object-cover"
                priority={i === 0}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/35 to-transparent md:bg-gradient-to-r md:from-ink/80 md:via-ink/30 md:to-transparent" />

              <div className="absolute inset-x-0 bottom-0 p-6 md:p-10 lg:p-12">
                <span className="inline-flex rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-primary">
                  {p.year}
                </span>
                <h2 className="mt-4 max-w-xl text-2xl font-bold tracking-tight text-white md:text-4xl">{p.title}</h2>
                <p className="mt-3 line-clamp-2 max-w-md text-sm leading-relaxed text-white/85 md:line-clamp-3 md:text-base">
                  {p.description}
                </p>
                <a
                  href="#agenda"
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-primary hover:text-white"
                >
                  Selengkapnya
                  <IconArrow className="h-4 w-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-1.5">
          {programs.map((p, i) => (
            <button
              key={p.slug}
              type="button"
              onClick={() => scrollTo(i)}
              aria-label={`Lihat ${p.title}`}
              aria-current={i === selected}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === selected ? 'w-8 bg-primary' : 'w-1.5 bg-line hover:bg-primary/40'
              }`}
            />
          ))}
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => embla?.scrollPrev()}
            aria-label="Foto sebelumnya"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-ink transition-colors hover:border-primary hover:text-primary"
          >
            <IconArrowLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => embla?.scrollNext()}
            aria-label="Foto berikutnya"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-ink transition-colors hover:border-primary hover:text-primary"
          >
            <IconArrow className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
