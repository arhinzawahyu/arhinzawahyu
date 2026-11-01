"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";

type Toast = { id: number; message: string; tone: "ok" | "error" };
type Ctx = { push: (message: string, tone?: Toast["tone"]) => void };

const ToastCtx = createContext<Ctx>({ push: () => {} });
export const useToast = () => useContext(ToastCtx);

const listeners = new Set<(t: Toast) => void>();
let seq = 0;
export function toast(message: string, tone: Toast["tone"] = "ok") {
  if (typeof window === "undefined") return;
  listeners.forEach((fn) => fn({ id: ++seq, message, tone }));
}

export function Toaster() {
  const [items, setItems] = useState<Toast[]>([]);
  useEffect(() => {
    const fn = (t: Toast) => {
      setItems((prev) => [...prev, t]);
      window.setTimeout(() => setItems((prev) => prev.filter((p) => p.id !== t.id)), 4200);
    };
    listeners.add(fn);
    return () => void listeners.delete(fn);
  }, []);

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed right-4 top-28 z-[90] flex w-[min(22rem,calc(100vw-2rem))] flex-col items-end gap-2"
    >
      {items.map((t) => (
        <div
          key={t.id}
          className="panel pop-in pointer-events-auto flex items-center gap-2.5 rounded-xl px-4 py-3 text-sm font-bold text-ink shadow-[0_14px_30px_rgba(39,35,67,0.16)]"
        >
          <i
            aria-hidden
            className={
              t.tone === "ok"
                ? "ri-checkbox-circle-fill text-[18px]"
                : "ri-error-warning-fill text-[18px]"
            }
          />
          {t.message}
        </div>
      ))}
    </div>
  );
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const push = useCallback((message: string, tone: Toast["tone"] = "ok") => toast(message, tone), []);
  return <ToastCtx.Provider value={{ push }}>{children}</ToastCtx.Provider>;
}
