"use client";

import { useState } from "react";
import Link from "next/link";
import { AuthDialog } from "../auth";

export function Mark({ size = 26 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 26 26" aria-hidden fill="none">
      <rect x="1" y="1" width="24" height="24" rx="4" fill="#272343" />
      <rect x="6.5" y="6" width="13" height="14" fill="#FFFFFF" />
      <path d="M9.5 9.5h7M9.5 12.5h7M9.5 15.5h4.5" stroke="#272343" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M6.5 6v14" stroke="#BAE8E8" strokeWidth="1.6" />
    </svg>
  );
}

const LINKS = [
  { href: "#cara-kerja", label: "Cara kerja" },
  { href: "#format", label: "Format" },
  { href: "#harga", label: "Harga" },
];

export function Nav({ signedIn }: { signedIn: boolean }) {
  const [auth, setAuth] = useState<null | "login" | "register">(null);
  const [menu, setMenu] = useState(false);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
        <div className="mx-auto flex w-full max-w-[1240px] items-center justify-between gap-3 rounded-xl border border-[color:var(--color-line)] bg-white px-3 py-2 shadow-[0_6px_20px_-16px_rgba(5,30,87,0.35)] sm:px-4">
          <Link href="/" className="flex items-center gap-2.5 rounded-lg pr-2">
            <Mark />
            <span className="text-[1.05rem] font-semibold tracking-[-0.02em]">Makalahin</span>
          </Link>

          <nav aria-label="Navigasi utama" className="hidden items-center gap-1 md:flex">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="rounded-lg px-3 py-2 text-[0.92rem] font-medium text-ink-soft transition-colors hover:bg-[var(--color-surface)] hover:text-[var(--color-brand)]"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {signedIn ? (
              <Link href="/dashboard" className="btn btn-brand btn-sm">
                <i aria-hidden className="ri-layout-grid-line text-[17px]" />
                Workspace
              </Link>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => setAuth("login")}
                  className="hidden rounded-lg px-3 py-2 text-[0.92rem] font-medium text-ink transition-colors hover:bg-[var(--color-surface)] sm:block"
                >
                  Masuk
                </button>
                <button type="button" onClick={() => setAuth("register")} className="btn btn-brand btn-sm">
                  Coba sekarang
                </button>
              </>
            )}
            <button
              type="button"
              onClick={() => setMenu((v) => !v)}
              aria-expanded={menu}
              aria-controls="nav-mobile"
              aria-label={menu ? "Tutup menu" : "Buka menu"}
              className="grid size-9 place-items-center rounded-lg text-ink md:hidden"
            >
              <i aria-hidden className={menu ? "ri-close-line text-xl" : "ri-menu-4-line text-xl"} />
            </button>
          </div>
        </div>

        {menu && (
          <div
            id="nav-mobile"
            className="panel mx-auto mt-2 w-full max-w-[1240px] overflow-hidden rounded-2xl p-2 md:hidden"
          >
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setMenu(false)}
                className="block rounded-xl px-3 py-3 text-sm font-bold text-ink hover:bg-[var(--color-surface)]"
              >
                {l.label}
              </a>
            ))}
            {!signedIn && (
              <button
                type="button"
                onClick={() => {
                  setMenu(false);
                  setAuth("login");
                }}
                className="block w-full rounded-xl px-3 py-3 text-left text-sm font-bold text-ink hover:bg-[var(--color-surface)]"
              >
                Masuk
              </button>
            )}
          </div>
        )}
      </header>

      <AuthDialog open={auth !== null} initialMode={auth ?? "login"} onClose={() => setAuth(null)} />
    </>
  );
}
