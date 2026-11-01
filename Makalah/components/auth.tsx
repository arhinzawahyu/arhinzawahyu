"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "./toast";

type Mode = "login" | "register";

export function AuthForm({
  initialMode = "login",
  onSuccess,
  compact = false,
}: {
  initialMode?: Mode;
  onSuccess?: () => void;
  compact?: boolean;
}) {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>(initialMode);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const res = await fetch("/api/v1/auth", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ action: mode, name, email, password }),
    });
    const data = (await res.json().catch(() => ({}))) as { error?: string };
    setBusy(false);
    if (!res.ok) {
      setError(data.error ?? "Gagal memproses. Coba lagi.");
      return;
    }
    toast(mode === "login" ? "Selamat datang kembali." : "Akun dibuat. Selamat menulis.");
    onSuccess?.();
    router.push("/dashboard");
    router.refresh();
  }

  return (
    <form onSubmit={submit} className="space-y-4" noValidate>
      <div className="flex gap-1 rounded-xl bg-white p-1 shadow-[inset_0_1px_3px_rgba(39,35,67,0.12)]">
        {(["login", "register"] as Mode[]).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => {
              setMode(m);
              setError("");
            }}
            aria-pressed={mode === m}
            className={`flex-1 rounded-lg px-3 py-2 text-sm font-bold transition-colors ${
              mode === m ? "bg-ink text-white" : "text-ink-soft hover:bg-ice"
            }`}
          >
            {m === "login" ? "Masuk" : "Daftar"}
          </button>
        ))}
      </div>

      {mode === "register" && (
        <div>
          <label className="label mb-1.5 block" htmlFor="auth-name">
            Nama lengkap
          </label>
          <input
            id="auth-name"
            className="field"
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoComplete="name"
            placeholder="Alya Rahmadani"
            required
          />
        </div>
      )}

      <div>
        <label className="label mb-1.5 block" htmlFor="auth-email">
          Email
        </label>
        <input
          id="auth-email"
          className="field"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="email"
          placeholder="nama@kampus.ac.id"
          required
        />
      </div>

      <div>
        <label className="label mb-1.5 block" htmlFor="auth-password">
          Kata sandi
        </label>
        <input
          id="auth-password"
          className="field"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete={mode === "login" ? "current-password" : "new-password"}
          placeholder={mode === "register" ? "Minimal 8 karakter" : "Kata sandi Anda"}
          minLength={8}
          required
        />
      </div>

      {error && (
        <p role="alert" className="flex items-start gap-2 rounded-lg bg-white/80 px-3 py-2 text-sm font-semibold text-ink">
          <i aria-hidden className="ri-error-warning-line mt-0.5 text-[16px]" />
          {error}
        </p>
      )}

      <button type="submit" className="btn btn-ink w-full" disabled={busy}>
        {busy ? (
          <>
            <i aria-hidden className="ri-loader-4-line animate-spin" /> Memproses
          </>
        ) : mode === "login" ? (
          "Masuk ke workspace"
        ) : (
          "Buat akun"
        )}
      </button>

      <div className="flex items-center gap-3">
        <span className="rule flex-1" />
        <span className="meta">atau</span>
        <span className="rule flex-1" />
      </div>

      <button type="button" className="btn btn-ghost w-full" disabled>
        <i aria-hidden className="ri-google-fill text-[17px]" />
        Masuk dengan Google
        <span className="meta ml-1 !text-[0.75rem] !text-ink-muted">segera</span>
      </button>

      {!compact && (
        <p className="meta leading-relaxed">
          Akun dipakai untuk menyimpan makalah, kuota generate, dan riwayat ekspor.
        </p>
      )}
    </form>
  );
}

export function AuthDialog({
  open,
  initialMode = "login",
  onClose,
}: {
  open: boolean;
  initialMode?: Mode;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
      className="m-auto w-[min(430px,calc(100vw-2rem))] rounded-2xl bg-transparent p-0 backdrop:bg-[rgba(39,35,67,0.38)]"
      aria-label="Masuk atau daftar Makalahin"
    >
      <div className="relative overflow-hidden rounded-2xl border border-[color:var(--color-line)] bg-canvas p-6 shadow-[0_30px_70px_-30px_rgba(39,35,67,0.45)]">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 grid size-9 place-items-center rounded-lg text-ink transition-colors hover:bg-white/70"
          aria-label="Tutup dialog"
        >
          <i aria-hidden className="ri-close-line text-xl" />
        </button>
        <h2 className="text-[1.6rem] font-extrabold leading-tight tracking-[-0.02em]">
          {initialMode === "register" ? "Buat akun Makalahin" : "Masuk ke meja kerja"}
        </h2>
        <p className="mt-1.5 mb-5 text-sm text-ink-soft">
          Semua makalah tersimpan per akun, beserta format dan sitasinya.
        </p>
        <AuthForm key={initialMode} initialMode={initialMode} onSuccess={onClose} compact />
      </div>
    </dialog>
  );
}
