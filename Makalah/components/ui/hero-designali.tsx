"use client";

import { useEffect, useRef } from "react";

/**
 * Cleaned from ui-layouts `hero-designali`. Drops ShineBorder (rainbow + backdrop-blur),
 * TypeWriter (react-typed, off-topic strings) and the grid backdrop (R-07).
 *
 * Kept: one cursor trail. Purpose: the page is a sheet of paper, so pointer motion
 * leaves ink behind it. Single accent, `aria-hidden`, honours prefers-reduced-motion.
 */

const TRAILS = 24;
const NODES = 30;
const FRICTION = 0.5;
const DAMPEN = 0.025;
const TENSION = 0.99;
const HUE = 218; // --color-brand #0062ff

type Knot = { x: number; y: number; vx: number; vy: number };

export function HeroTrail({ className = "" }: { className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = canvas.current;
    const host = el?.parentElement;
    if (!el || !host) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = el.getContext("2d");
    if (!ctx) return;

    const pos = { x: host.clientWidth / 2, y: host.clientHeight * 0.62 };
    let trails: Knot[][] = [];
    let phase = Math.random() * Math.PI * 2;
    let raf = 0;

    const seed = () => {
      trails = Array.from({ length: TRAILS }, () =>
        Array.from({ length: NODES }, () => ({ x: pos.x, y: pos.y, vx: 0, vy: 0 })),
      );
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = host.clientWidth;
      const h = host.clientHeight;
      el.width = Math.round(w * dpr);
      el.height = Math.round(h * dpr);
      el.style.width = `${w}px`;
      el.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const move = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      pos.x = e.clientX - r.left;
      pos.y = e.clientY - r.top;
      if (!raf) raf = requestAnimationFrame(render);
    };

    const render = () => {
      ctx.clearRect(0, 0, el.width, el.height);
      phase += 0.0015;
      ctx.strokeStyle = `hsla(${Math.round(HUE + Math.sin(phase) * 12)}, 100%, 46%, 0.05)`;
      ctx.lineWidth = 9;
      ctx.lineCap = "round";

      for (let i = 0; i < trails.length; i++) {
        const nodes = trails[i];
        let k = 0.42 + (i / TRAILS) * 0.03;
        const head = nodes[0];
        head.vx += (pos.x - head.x) * k;
        head.vy += (pos.y - head.y) * k;
        head.vx *= FRICTION;
        head.vy *= FRICTION;
        head.x += head.vx;
        head.y += head.vy;

        for (let j = 1; j < nodes.length; j++) {
          const n = nodes[j];
          const p = nodes[j - 1];
          n.vx += (p.x - n.x) * k + p.vx * DAMPEN;
          n.vy += (p.y - n.y) * k + p.vy * DAMPEN;
          n.vx *= FRICTION;
          n.vy *= FRICTION;
          n.x += n.vx;
          n.y += n.vy;
          k *= TENSION;
        }

        ctx.beginPath();
        ctx.moveTo(nodes[0].x, nodes[0].y);
        for (let j = 1; j < nodes.length - 1; j++) {
          const a = nodes[j];
          const b = nodes[j + 1];
          ctx.quadraticCurveTo(a.x, a.y, (a.x + b.x) / 2, (a.y + b.y) / 2);
        }
        const tail = nodes[nodes.length - 1];
        ctx.lineTo(tail.x, tail.y);
        ctx.stroke();
      }

      raf = requestAnimationFrame(render);
    };

    seed();
    resize();
    host.addEventListener("pointermove", move);

    const ro = new ResizeObserver(resize);
    ro.observe(host);

    return () => {
      cancelAnimationFrame(raf);
      raf = 0;
      host.removeEventListener("pointermove", move);
      ro.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvas}
      aria-hidden
      className={`pointer-events-none ${className}`}
    />
  );
}

export default HeroTrail;
