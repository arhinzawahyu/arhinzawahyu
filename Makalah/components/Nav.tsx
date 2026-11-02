"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, List, X } from "@phosphor-icons/react";
import { Button3D } from "./Button3D";

const links = [
  { href: "#tentang", label: "Tentang" },
  { href: "#cara-kerja", label: "Cara kerja" },
  { href: "#fitur", label: "Kapabilitas" },
  { href: "#template", label: "Template" },
  { href: "#tanya", label: "Tanya" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = links
      .map((l) => document.getElementById(l.href.slice(1)))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(`#${visible.target.id}`);
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0, 0.25, 0.6] },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = prev;
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[1000] transition-[height,background,border-color] duration-normal ease-token ${
        scrolled
          ? "h-16 border-b border-ink-200/80 bg-white/85 backdrop-blur-md md:h-[72px]"
          : "h-16 border-b border-transparent bg-transparent md:h-[72px]"
      }`}
    >
      <div className="container flex h-full items-center justify-between gap-6">
        <Link
          href="#atas"
          className="flex h-11 items-center gap-2.5 font-heading text-[19px] font-extrabold tracking-[-0.02em] text-navy"
          aria-label="Makalahin, ke bagian atas"
        >
          <span
            aria-hidden="true"
            className="grid h-7 w-7 place-items-center rounded-md bg-gradient-to-b from-primary-500 to-navy text-[13px] font-extrabold text-white shadow-[inset_0_1px_0_rgba(255,255,255,.45),0_2px_0_#033d52]"
          >
            M
          </span>
          Makalahin
        </Link>

        <nav aria-label="Navigasi utama" className="hidden items-center gap-1 lg:flex">
          {links.map((l) => {
            const isActive = active === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={isActive ? "true" : undefined}
                className={`inline-flex min-h-[44px] items-center border-b-2 px-3 text-body-sm transition-colors duration-fast ease-token hover:text-navy ${
                  isActive
                    ? "border-navy font-semibold text-navy"
                    : "border-transparent font-medium text-ink-600"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <Link
            href="#gratis"
            className="inline-flex min-h-[44px] items-center rounded-lg px-3 text-body-sm font-medium text-ink-600 transition-colors duration-fast ease-token hover:text-navy"
          >
            Biaya
          </Link>
          <Button3D href="#gratis" size="md">
            Mulai susun
            <ArrowRight size={16} weight="bold" aria-hidden="true" />
          </Button3D>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="menu-ponsel"
          aria-label={open ? "Tutup menu" : "Buka menu"}
          className="grid h-11 w-11 place-items-center rounded-lg border border-ink-200 bg-white text-navy transition-colors duration-fast hover:bg-ink-50 lg:hidden"
        >
          {open ? <X size={20} weight="bold" /> : <List size={20} weight="bold" />}
        </button>
      </div>

      <div
        aria-hidden="true"
        className="scroll-progress absolute inset-x-0 bottom-0 h-[2px]"
      />

      <div
        id="menu-ponsel"
        ref={panelRef}
        hidden={!open}
        className="container pb-6 pt-2 lg:hidden"
      >
        <div className="rounded-2xl border border-ink-200 bg-white p-3 shadow-lg">
          <nav aria-label="Navigasi ponsel" className="flex flex-col">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="flex min-h-[44px] items-center border-b border-ink-100 px-2 text-body-md font-medium text-ink-700 transition-colors hover:text-primary-600 last:border-b-0"
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <Button3D href="#gratis" size="lg" className="mt-3 w-full">
            Mulai susun
            <ArrowRight size={18} weight="bold" aria-hidden="true" />
          </Button3D>
        </div>
      </div>
    </header>
  );
}
