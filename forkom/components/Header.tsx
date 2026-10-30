'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';

const nav = [
  { href: '#visi', label: 'Visi & Misi' },
  { href: '#divisi', label: 'Divisi' },
  { href: '#agenda', label: 'Agenda' },
  { href: '#aspirasi', label: 'Aspirasi' },
  { href: '#artikel', label: 'Artikel' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-white transition-shadow duration-300 ${
        solid ? 'border-b border-line/80' : ''
      }`}
    >
      <div className="shell flex h-20 items-center justify-between">
        <a href="#atas" className="flex items-center gap-3" aria-label="Forkom Informatika — ke awal halaman">
          <Image src="/logo.png" alt="Forkom Informatika" width={48} height={57} className="h-12 w-auto" priority />
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Navigasi utama">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-ink-muted transition-colors hover:text-primary"
            >
              {item.label}
            </a>
          ))}
          <a href="#gabung" className="btn-primary !px-5 !py-2.5">
            Gabung
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? 'Tutup menu' : 'Buka menu'}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-line lg:hidden"
        >
          <span className="relative block h-3.5 w-5">
            <span
              className={`absolute left-0 h-[1.5px] w-full bg-ink transition-all duration-300 ${
                open ? 'top-1.5 rotate-45' : 'top-0'
              }`}
            />
            <span
              className={`absolute left-0 top-1.5 h-[1.5px] w-full bg-ink transition-opacity duration-200 ${
                open ? 'opacity-0' : 'opacity-100'
              }`}
            />
            <span
              className={`absolute left-0 h-[1.5px] w-full bg-ink transition-all duration-300 ${
                open ? 'top-1.5 -rotate-45' : 'top-3'
              }`}
            />
          </span>
        </button>
      </div>

      <div id="menu-mobile" hidden={!open} className="border-t border-line bg-white lg:hidden">
        <nav className="shell flex flex-col gap-1 py-4" aria-label="Navigasi seluler">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="rounded-xl px-2 py-3 text-base font-medium text-ink hover:bg-primary-soft"
            >
              {item.label}
            </a>
          ))}
          <a href="#aspirasi" onClick={() => setOpen(false)} className="btn-primary mt-2">
            Kirim aspirasi
          </a>
        </nav>
      </div>
    </header>
  );
}
