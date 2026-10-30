'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

type Props = {
  /** Kicker naming the statement, e.g. "Visi". */
  label: string;
  lines: string[];
  /** Scroll length of the pin, in multiples of the viewport. */
  distance?: number;
};

/** Pinned section where each word lights up as the page scrolls. */
export default function RevealText({ label, lines, distance = 1.2 }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const lines2 = lines.map((line) => line.split(' '));
  const long = lines.join(' ').split(' ').length > 16;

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
        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-primary">{label}</p>
        <h2
          className={`max-w-4xl text-balance font-bold text-ink ${
            long ? 'text-[clamp(1.75rem,2.8vw,2.75rem)]' : 'text-title md:text-[clamp(2.25rem,4vw,3.75rem)]'
          }`}
        >
          {lines2.map((words, li) => (
            <span key={li} className={li ? 'mt-4 block md:mt-6' : 'block'}>
              {words.map((word, i) => (
                <span key={`${word}-${i}`} className="reveal-word mr-[0.25em]">
                  {word}
                </span>
              ))}
            </span>
          ))}
        </h2>
      </div>
    </div>
  );
}
