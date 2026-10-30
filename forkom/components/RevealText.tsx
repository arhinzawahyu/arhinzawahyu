'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

type Props = {
  lines: string[];
  /** Scroll length of the pin, in multiples of the viewport. */
  distance?: number;
};

/** Pinned section where each word lights up as the page scrolls. */
export default function RevealText({ lines, distance = 1.2 }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const words = lines.join(' ').split(' ');

  useEffect(() => {
    const el = root.current;
    if (!el) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.set(el.querySelectorAll('.reveal-word'), { opacity: 1 });
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll('.reveal-word'),
        { opacity: 0.25 },
        {
          opacity: 1,
          stagger: 0.08,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top top',
            end: `+=${window.innerHeight * distance}`,
            scrub: 0.4,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        },
      );
    }, el);

    return () => ctx.revert();
  }, [distance]);

  return (
    <div ref={root} className="flex min-h-[100svh] items-center bg-white">
      <div className="shell">
        <h2 className="max-w-4xl text-balance text-title font-bold text-ink md:text-[clamp(2.25rem,4vw,3.75rem)]">
          {words.map((word, i) => (
            <span key={`${word}-${i}`} className="reveal-word mr-[0.25em]">
              {word}
            </span>
          ))}
        </h2>
      </div>
    </div>
  );
}
