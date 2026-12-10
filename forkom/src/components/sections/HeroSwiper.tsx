"use client";

import { useEffect, useState } from "react";
import type { HeroSlideItem } from "@/types/forkom";

const HOLD_MS = 5000;

interface HeroSwiperProps {
  slides: HeroSlideItem[];
}

/**
 * Galeri foto full-bleed tanpa tombol, teks, atau pagination di atas kanvas.
 * Foto berganti otomatis dengan crossfade; mati saat prefers-reduced-motion.
 */
export function HeroSwiper({ slides }: HeroSwiperProps) {
  const [active, setActive] = useState(0);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [gagal, setGagal] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduceMotion(query.matches);
    const onChange = (event: MediaQueryListEvent) => setReduceMotion(event.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (reduceMotion || slides.length <= 1) return;
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % slides.length);
    }, HOLD_MS);
    return () => window.clearInterval(timer);
  }, [reduceMotion, slides.length]);

  return (
    <section
      id="beranda"
      aria-label="Galeri kegiatan FORKOM Informatika"
      className="on-dark relative h-[100svh] min-h-[560px] w-full overflow-hidden bg-navy"
    >
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          aria-hidden={index !== active}
          className="absolute inset-0 transition-opacity duration-700 ease-out"
          style={{ opacity: index === active ? 1 : 0 }}
        >
          {gagal[slide.id] ? null : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={slide.imageUrl}
              alt={slide.imageAlt}
              onError={() => setGagal((prev) => ({ ...prev, [slide.id]: true }))}
              loading={index === 0 ? "eager" : "lazy"}
              fetchPriority={index === 0 ? "high" : "auto"}
              decoding="async"
              className="h-full w-full object-cover object-center"
            />
          )}
          <span className="sr-only">{slide.caption}</span>
        </div>
      ))}

      {/* Scrim tipis di puncak agar navbar transparan tetap terbaca. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-28"
        style={{
          background:
            "linear-gradient(180deg, rgba(9, 20, 38, 0.52) 0%, rgba(9, 20, 38, 0) 100%)",
        }}
      />
    </section>
  );
}
