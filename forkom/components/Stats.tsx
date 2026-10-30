'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { Stat } from '@/lib/content';

/** Counts up once when the strip enters the viewport. Markup ships the final numbers for no-JS. */
export default function Stats({ items }: { items: Stat[] }) {
  const root = useRef<HTMLDListElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-count]').forEach((node) => {
        const end = Number(node.dataset.count ?? 0);
        const counter = { value: 0 };
        gsap.to(counter, {
          value: end,
          duration: 1.4,
          ease: 'power2.out',
          snap: { value: 1 },
          onUpdate: () => {
            node.textContent = String(Math.round(counter.value));
          },
          scrollTrigger: { trigger: el, start: 'top 85%', once: true },
        });
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <dl
      ref={root}
      className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-4"
    >
      {items.map((s) => (
        <div key={s.label} className="bg-white p-5 md:p-7">
          <dd className="text-3xl font-bold tracking-tight tabular-nums md:text-4xl">
            <span data-count={s.value}>{s.value}</span>
            {s.suffix}
          </dd>
          <dt className="mt-1.5 text-xs font-medium text-ink-muted md:text-sm">{s.label}</dt>
        </div>
      ))}
    </dl>
  );
}
