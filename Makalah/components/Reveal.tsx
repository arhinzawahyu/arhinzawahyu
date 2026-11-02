"use client";

import { useEffect, useRef, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "section" | "li" | "article";
  /** Cards only: settle from a 2deg tilt, as if set down on the desk. Text stays untilted. */
  tilt?: boolean;
};

export function Reveal({
  children,
  delay = 0,
  y = 26,
  className,
  as = "div",
  tilt = false,
}: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let ctx: { revert: () => void } | undefined;

    (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      gsap.registerPlugin(ScrollTrigger);

      const el = ref.current;
      if (!el) return;

      ctx = gsap.context(() => {
        gsap.fromTo(
          el,
          tilt ? { y, opacity: 0, rotateX: 2, transformPerspective: 900 } : { y, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            ...(tilt ? { rotateX: 0 } : {}),
            duration: 0.85,
            delay,
            ease: "expo.out",
            immediateRender: false,
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          },
        );
      });
    })();

    return () => ctx?.revert();
  }, [delay, y, tilt]);

  const Tag = as;
  return (
    <Tag ref={ref as never} className={className}>
      {children}
    </Tag>
  );
}
