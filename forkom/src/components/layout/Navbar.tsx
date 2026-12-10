"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { List, X } from "@phosphor-icons/react";

const navItems = [
  { label: "Beranda", href: "/#beranda" },
  { label: "Visi dan Misi", href: "/#visi-misi" },
  { label: "Program Kerja", href: "/#program-kerja" },
  { label: "Divisi", href: "/#divisi" },
  { label: "Aspirasi", href: "/#aspirasi" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    // Transparan hanya valid di atas hero; halaman lain langsung memakai bar terang.
    const hasHero = Boolean(document.getElementById("beranda"));
    const onScroll = () => setScrolled(!hasHero || window.scrollY >= 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    const firstFocusable = panel?.querySelector<HTMLElement>(
      "a, button, [tabindex]:not([tabindex='-1'])",
    );
    firstFocusable?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
        return;
      }
      if (event.key !== "Tab" || !panel) return;
      const focusables = Array.from(
        panel.querySelectorAll<HTMLElement>("a, button, [tabindex]:not([tabindex='-1'])"),
      );
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[padding] duration-300 ${
        scrolled ? "px-3 pt-3 sm:px-5 sm:pt-4" : "px-0 pt-0"
      }`}
    >
      <div
        className={`mx-auto flex h-[76px] w-full items-center justify-between gap-4 transition-[background-color,border-color,box-shadow,color] duration-300 ${
          scrolled
            ? "max-w-[1180px] rounded-[24px] border border-hairline bg-white/95 px-4 shadow-[0_10px_30px_-18px_rgba(15,23,42,0.38)] backdrop-blur-md sm:px-6"
            : "max-w-none border border-transparent bg-transparent px-5 sm:px-8 lg:px-12"
        }`}
      >
        <a
          href="/#beranda"
          className="flex min-h-[44px] items-center gap-3 rounded-[12px]"
          aria-label="FORKOM Informatika, kembali ke beranda"
        >
          <Image
            src="/images/logo-forkom.svg"
            alt="Logo Forum Komunikasi Mahasiswa Informatika"
            width={40}
            height={40}
            priority
            className="h-10 w-10 object-contain"
          />
          <span className="flex flex-col leading-none">
            <span
              className={`font-display text-[15px] font-extrabold tracking-[-0.02em] ${
                scrolled ? "text-ink" : "text-white"
              }`}
            >
              FORKOM
            </span>
            <span
              className={`mt-1 font-mono text-[10px] tracking-[0.14em] ${
                scrolled ? "text-ink-soft" : "text-white/78"
              }`}
            >
              INFORMATIKA
            </span>
          </span>
        </a>

        <nav aria-label="Navigasi utama" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={`inline-flex min-h-[44px] items-center rounded-[12px] px-3 text-[14px] font-medium transition-colors ${
                    scrolled
                      ? "text-ink-soft hover:bg-canvas hover:text-ink"
                      : "text-white/88 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="/#aspirasi"
            className={`hidden min-h-[44px] items-center rounded-[12px] px-5 text-[14px] font-semibold transition-colors lg:inline-flex ${
              scrolled
                ? "bg-cobalt text-white hover:bg-electric"
                : "border border-white/40 bg-white/10 text-white hover:bg-white/20"
            }`}
          >
            Kirim Aspirasi
          </a>
          <button
            ref={triggerRef}
            type="button"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label="Buka menu navigasi"
            className={`inline-flex h-11 w-11 items-center justify-center rounded-[12px] border transition-colors lg:hidden ${
              scrolled
                ? "border-hairline bg-card text-ink hover:bg-canvas"
                : "border-white/30 bg-white/10 text-white hover:bg-white/20"
            }`}
          >
            <List size={20} weight="bold" aria-hidden="true" />
          </button>
        </div>
      </div>

      {open ? (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <button
            type="button"
            tabIndex={-1}
            aria-hidden="true"
            onClick={() => setOpen(false)}
            className="absolute inset-0 h-full w-full cursor-default bg-navy/60"
          />
          <div
            id="menu-mobile"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Menu navigasi"
            className="absolute inset-x-3 top-3 rounded-[24px] border border-hairline bg-card p-5 shadow-xl"
          >
            <div className="flex items-center justify-between">
              <span className="text-[12px] font-medium text-ink-soft">Navigasi</span>
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  triggerRef.current?.focus();
                }}
                aria-label="Tutup menu navigasi"
                className="inline-flex h-11 w-11 items-center justify-center rounded-[12px] border border-hairline bg-canvas text-ink hover:bg-hairline"
              >
                <X size={18} weight="bold" aria-hidden="true" />
              </button>
            </div>
            <nav aria-label="Navigasi seluler" className="mt-4">
              <ul className="flex flex-col">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="flex min-h-[52px] items-center justify-between border-b border-hairline text-base font-semibold text-ink"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <a
              href="/#aspirasi"
              onClick={() => setOpen(false)}
              className="mt-5 inline-flex min-h-[48px] w-full items-center justify-center rounded-[12px] bg-cobalt px-5 text-sm font-semibold text-white hover:bg-electric"
            >
              Kirim Aspirasi
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
