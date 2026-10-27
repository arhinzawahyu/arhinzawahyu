"use client";

import { useEffect } from "react";

export default function Motion() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const visuals = Array.from(document.querySelectorAll<HTMLElement>("[data-visual]"));
    const steps = Array.from(document.querySelectorAll<HTMLElement>("[data-step]"));

    const showStage = (index: number) => {
      visuals.forEach((el, i) => {
        const on = i === index;
        el.style.opacity = on ? "1" : "0";
        el.style.transform = on ? "none" : "translateY(8px)";
        el.style.pointerEvents = on ? "auto" : "none";
        // Ghosting: taller hidden stage bled through under the short one.
        // Outgoing hides instantly; only the incoming stage fades in.
        el.style.visibility = on ? "visible" : "hidden";
        el.style.transition = "opacity 320ms ease, transform 320ms ease";
      });
      steps.forEach((el, i) => {
        el.style.borderColor = i === index ? "#176b87" : "rgba(23, 107, 135, 0.16)";
        el.style.opacity = i === index ? "1" : "0.55";
      });
    };

    if (reduced) {
      // Stack every stage visual so nothing is hidden when motion is off.
      const box = visuals[0]?.parentElement;
      if (box) {
        box.style.position = "static";
        box.style.height = "auto";
        box.style.padding = "1.25rem";
        box.style.display = "grid";
        box.style.gap = "1rem";
      }
      visuals.forEach((el) => {
        el.style.position = "static";
        el.style.opacity = "1";
      });
      document.querySelectorAll<HTMLElement>("[data-reveal], [data-hero]").forEach((el) => {
        el.style.opacity = "1";
      });
      return;
    }

    visuals.forEach((el) => {
      el.style.position = "absolute";
      el.style.inset = "1.25rem";
      el.style.display = "flex";
      el.style.flexDirection = "column";
      el.style.justifyContent = "flex-start";
    });
    showStage(0);

    // A native <details> menu does not close on link click; one listener is
    // cheaper than making the header a client component.
    document.querySelectorAll<HTMLAnchorElement>("details[data-menu] a").forEach((a) => {
      a.addEventListener("click", () => a.closest("details")?.removeAttribute("open"));
    });

    let cleanup: (() => void) | undefined;

    (async () => {
      const [{ gsap }, { ScrollTrigger }, { default: Lenis }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
        import("lenis"),
      ]);
      gsap.registerPlugin(ScrollTrigger);

      const lenis = new Lenis({ duration: 1.05, smoothWheel: true });
      lenis.on("scroll", ScrollTrigger.update);
      const raf = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);

      const ctx = gsap.context(() => {
        gsap.from("[data-hero]", {
          y: 22,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.09,
        });

        const target = document.querySelector<HTMLElement>("[data-typing]");
        if (target) {
          const text = target.textContent ?? "";
          target.textContent = "";
          const chars = [...text].map((ch) => {
            const span = document.createElement("span");
            span.textContent = ch;
            span.style.opacity = "0";
            target.appendChild(span);
            return span;
          });
          gsap.to(chars, {
            opacity: 1,
            duration: 0.01,
            stagger: 0.018,
            delay: 0.45,
            ease: "none",
          });
        }

        document.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
          const speed = Number(el.dataset.parallax ?? 0.1);
          gsap.to(el, {
            yPercent: speed * 100,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
          gsap.from(el, {
            y: 26,
            opacity: 0,
            duration: 0.7,
            ease: "power2.out",
            // "top bottom" fires on create when the element is already in view;
            // "top 85%" never fires for content that can't scroll to that line.
            scrollTrigger: { trigger: el, start: "top bottom", once: true },
          });
        });

        gsap.to("[data-progress]", {
          scaleX: 1,
          ease: "none",
          scrollTrigger: { start: 0, end: "max", scrub: 0.3 },
        });

        const head = document.querySelector<HTMLElement>("[data-running-head]");
        ScrollTrigger.create({
          start: 24,
          onEnter: () => head?.setAttribute("data-scrolled", ""),
          onLeaveBack: () => head?.removeAttribute("data-scrolled"),
        });

        document.querySelectorAll<HTMLElement>("[data-nav]").forEach((link) => {
          const section = document.querySelector(link.getAttribute("href") ?? "null");
          if (!section) return;
          ScrollTrigger.create({
            trigger: section,
            start: "top 60%",
            end: "bottom 60%",
            onToggle: (self) => link.toggleAttribute("data-active", self.isActive),
          });
        });

        steps.forEach((el, i) => {
          ScrollTrigger.create({
            trigger: el,
            start: "top 65%",
            end: "bottom 65%",
            onEnter: () => showStage(i),
            onEnterBack: () => showStage(i),
          });
        });
      });

      cleanup = () => {
        ctx.revert();
        gsap.ticker.remove(raf);
        lenis.destroy();
        ScrollTrigger.getAll().forEach((s) => s.kill());
      };
    })();

    return () => cleanup?.();
  }, []);

  return null;
}
