'use client';

import { useEffect, useState } from 'react';

export type ToastState = { tone: 'ok' | 'error'; message: string } | null;

export function useToast() {
  const [toast, setToast] = useState<ToastState>(null);
  const [nonce, setNonce] = useState(0);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 6000);
    return () => clearTimeout(t);
  }, [toast, nonce]);

  return {
    toast,
    show: (t: ToastState) => {
      setNonce((n) => n + 1);
      setToast(t);
    },
    clear: () => setToast(null),
  };
}

/** Custom toast — browser alert/confirm are never used. */
export default function Toast({ toast, onClose }: { toast: ToastState; onClose: () => void }) {
  return (
    <div aria-live="polite" role="status" className="pointer-events-none fixed inset-x-0 bottom-6 z-[90] flex justify-center px-6">
      {toast && (
        <div
          className={`pointer-events-auto flex max-w-md items-start gap-3 rounded-xl border bg-white px-5 py-4 text-sm shadow-[0_24px_60px_-24px_rgba(17,24,39,0.4)] ${
            toast.tone === 'ok' ? 'border-primary/30' : 'border-accent/40'
          }`}
        >
          <span aria-hidden className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${toast.tone === 'ok' ? 'bg-primary' : 'bg-accent'}`} />
          <p className="flex-1 leading-relaxed text-ink">{toast.message}</p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup notifikasi"
            className="-mr-1 rounded-full px-2 py-0.5 text-base leading-none text-ink-muted transition-colors hover:text-ink"
          >
            ×
          </button>
        </div>
      )}
    </div>
  );
}
