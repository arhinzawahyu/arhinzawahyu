"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Mark } from "../landing/nav";
import { toast } from "../toast";

type Item = {
  id: string;
  title: string;
  campus: string;
  updated_at: string;
  citations: number;
  segments: { key: string; label: string; filled: boolean }[];
};

type User = { name: string; email: string; plan: string; quota_used: number };

const QUOTA = 20;

function relative(iso: string) {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.round(diff / 60000);
  if (mins < 1) return "baru saja";
  if (mins < 60) return `${mins} menit lalu`;
  const hours = Math.round(mins / 60);
  if (hours < 24) return `${hours} jam lalu`;
  const days = Math.round(hours / 24);
  return days < 30 ? `${days} hari lalu` : new Date(iso).toLocaleDateString("id-ID");
}

export function Workspace({ user, items }: { user: User; items: Item[] }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [newOpen, setNewOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [busy, setBusy] = useState(false);
  const [confirm, setConfirm] = useState<Item | null>(null);
  const [notesOpen, setNotesOpen] = useState(false);
  const newRef = useRef<HTMLDialogElement>(null);
  const confirmRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const el = newRef.current;
    if (!el) return;
    if (newOpen && !el.open) el.showModal();
    if (!newOpen && el.open) el.close();
  }, [newOpen]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? items.filter((i) => (i.title + " " + i.campus).toLowerCase().includes(q)) : items;
  }, [items, query]);

  const pendingCitations = items.filter((i) => i.citations === 0).length;
  const unfinished = items.filter((i) => i.segments.some((s) => !s.filled)).length;

  async function create() {
    if (title.trim().length < 4) {
      toast("Judul minimal 4 karakter.", "error");
      return;
    }
    setBusy(true);
    const res = await fetch("/api/v1/makalah", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ title }),
    });
    const data = (await res.json().catch(() => ({}))) as { makalah?: { id: string }; error?: string };
    setBusy(false);
    if (!res.ok || !data.makalah) {
      toast(data.error ?? "Gagal membuat makalah.", "error");
      return;
    }
    router.push(`/dashboard/makalah/${data.makalah.id}`);
  }

  async function remove(item: Item) {
    const res = await fetch(`/api/v1/makalah/${item.id}`, { method: "DELETE" });
    setConfirm(null);
    if (!res.ok) {
      toast("Gagal menghapus makalah.", "error");
      return;
    }
    toast("Makalah dihapus.");
    router.refresh();
  }

  async function logout() {
    await fetch("/api/v1/auth", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ action: "logout" }),
    });
    router.push("/");
    router.refresh();
  }

  const quotaPct = Math.min(100, Math.round((user.quota_used / QUOTA) * 100));

  return (
    <div className="min-h-screen bg-ice/30">
      <div className="mx-auto flex w-full max-w-[1500px]">
        <aside className="sticky top-0 hidden h-screen w-[260px] shrink-0 flex-col border-r border-[color:var(--color-line)] bg-ice/60 px-4 py-5 lg:flex">
          <Link href="/" className="flex items-center gap-2.5 px-2">
            <Mark size={24} />
            <span className="text-[1.02rem] font-extrabold tracking-[-0.03em]">Makalahin</span>
          </Link>

          <nav aria-label="Navigasi workspace" className="mt-7 space-y-1">
            <Link
              href="/dashboard"
              aria-current="page"
              className="flex items-center gap-2.5 rounded-lg bg-white px-3 py-2.5 text-[0.92rem] font-bold text-ink shadow-[0_1px_0_rgba(39,35,67,0.08)]"
            >
              <i aria-hidden className="ri-file-list-3-line text-[17px]" />
              Makalah saya
            </Link>
            <button
              type="button"
              onClick={() => setNewOpen(true)}
              className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-[0.92rem] font-semibold text-ink-soft transition-colors hover:bg-white/70 hover:text-ink"
            >
              <i aria-hidden className="ri-add-line text-[17px]" />
              Makalah baru
            </button>
          </nav>

          <div className="mt-auto space-y-3">
            <div className="rounded-xl border border-[color:var(--color-line)] bg-white p-3.5">
              <div className="flex items-baseline justify-between">
                <p className="text-[0.82rem] font-bold">Kuota generate</p>
                <p className="font-mono text-[0.72rem] tabular-nums text-ink-muted">
                  {user.quota_used}/{QUOTA}
                </p>
              </div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-ice" role="img" aria-label={`${quotaPct}% kuota terpakai`}>
                <div className="h-full rounded-full bg-ink" style={{ width: `${quotaPct}%` }} />
              </div>
              <p className="mt-2 text-[0.74rem] leading-snug text-ink-muted">
                Paket {user.plan === "free" ? "Dasar" : user.plan}. Reset setiap awal bulan.
              </p>
            </div>

            <div className="rounded-xl border border-[color:var(--color-line)] bg-white p-3.5">
              <p className="truncate text-[0.88rem] font-bold">{user.name}</p>
              <p className="truncate text-[0.75rem] text-ink-muted">{user.email}</p>
              <button
                type="button"
                onClick={logout}
                className="mt-2.5 w-full rounded-lg border border-[color:var(--color-line)] px-2 py-1.5 text-[0.78rem] font-bold text-ink transition-colors hover:bg-ice"
              >
                Keluar
              </button>
            </div>
          </div>
        </aside>

        <div className="min-w-0 flex-1">
          <header className="sticky top-0 z-30 border-b border-[color:var(--color-line)] bg-canvas">
            <div className="flex flex-wrap items-center gap-3 px-4 py-3 sm:px-6">
              <Link href="/" className="lg:hidden" aria-label="Ke beranda">
                <Mark size={24} />
              </Link>
              <div className="relative min-w-0 flex-1 sm:max-w-[340px]">
                <i
                  aria-hidden
                  className="ri-search-line pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[16px] text-ink-muted"
                />
                <input
                  className="field !py-2 pl-9 text-[0.9rem]"
                  placeholder="Cari judul atau kampus"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  aria-label="Cari makalah"
                />
              </div>

              <div className="ml-auto flex items-center gap-2">
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setNotesOpen((v) => !v)}
                    aria-expanded={notesOpen}
                    aria-label="Notifikasi"
                    className="relative grid size-10 place-items-center rounded-lg border border-[color:var(--color-line)] bg-white text-ink transition-colors hover:bg-ice"
                  >
                    <i aria-hidden className="ri-notification-3-line text-[17px]" />
                    {pendingCitations + unfinished > 0 && (
                      <span className="absolute right-2 top-2 size-2 rounded-full bg-ink ring-2 ring-white" />
                    )}
                  </button>
                  {notesOpen && (
                    <div className="absolute right-0 top-12 w-[290px] rounded-xl border border-[color:var(--color-line)] bg-white p-3 shadow-[0_18px_40px_rgba(39,35,67,0.14)]">
                      <p className="label">Ringkasan hari ini</p>
                      <ul className="mt-2 space-y-2 text-[0.86rem] text-ink-soft">
                        <li className="flex gap-2">
                          <i aria-hidden className="ri-file-edit-line mt-0.5 text-[15px] text-ink" />
                          {unfinished} makalah masih ada bagian kosong.
                        </li>
                        <li className="flex gap-2">
                          <i aria-hidden className="ri-double-quotes-l mt-0.5 text-[15px] text-ink" />
                          {pendingCitations} makalah belum punya daftar pustaka.
                        </li>
                        <li className="flex gap-2">
                          <i aria-hidden className="ri-flashlight-line mt-0.5 text-[15px] text-ink" />
                          Sisa kuota generate: {Math.max(0, QUOTA - user.quota_used)}.
                        </li>
                      </ul>
                    </div>
                  )}
                </div>
                <button type="button" onClick={() => setNewOpen(true)} className="btn btn-ink btn-sm">
                  <i aria-hidden className="ri-add-line text-[16px]" />
                  <span className="hidden sm:inline">Buat makalah baru</span>
                  <span className="sm:hidden">Baru</span>
                </button>
              </div>
            </div>
          </header>

          <main className="px-4 py-6 sm:px-6 sm:py-8">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <h1 className="text-[1.55rem] font-extrabold tracking-[-0.03em] sm:text-[1.8rem]">
                  Makalah saya
                </h1>
                <p className="mt-1 text-[0.9rem] text-ink-soft">
                  {items.length} dokumen · {unfinished} belum lengkap
                </p>
              </div>
            </div>

            {filtered.length === 0 ? (
              <div className="mt-6 rounded-2xl border border-dashed border-[color:var(--color-line)] bg-white/70 p-10 text-center">
                <div className="mx-auto grid size-12 place-items-center rounded-xl bg-ice text-ink">
                  <i aria-hidden className="ri-file-add-line text-[22px]" />
                </div>
                <h2 className="mt-4 text-[1.1rem] font-extrabold">
                  {items.length === 0 ? "Belum ada makalah" : "Tidak ada yang cocok"}
                </h2>
                <p className="mx-auto mt-1.5 max-w-[38ch] text-[0.9rem] text-ink-soft">
                  {items.length === 0
                    ? "Mulai dari judul. Cover, margin, dan sitasi menyusul otomatis."
                    : "Coba kata kunci lain, atau buat makalah baru."}
                </p>
                <button type="button" onClick={() => setNewOpen(true)} className="btn btn-ink btn-sm mt-5">
                  Buat makalah baru
                </button>
              </div>
            ) : (
              <ul className="stagger mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {filtered.map((item) => {
                  const done = item.segments.filter((s) => s.filled).length;
                  return (
                    <li
                      key={item.id}
                      className="group relative flex flex-col rounded-[14px] border border-[color:var(--color-line)] bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_28px_-16px_rgba(39,35,67,0.35)]"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <h2 className="text-[1.02rem] font-extrabold leading-snug tracking-[-0.01em]">
                          <Link href={`/dashboard/makalah/${item.id}`} className="after:absolute after:inset-0">
                            {item.title}
                          </Link>
                        </h2>
                        <button
                          type="button"
                          onClick={() => {
                            setConfirm(item);
                            confirmRef.current?.showModal();
                          }}
                          className="relative z-10 grid size-8 shrink-0 place-items-center rounded-lg text-ink-muted transition-colors hover:bg-ice hover:text-ink"
                          aria-label={`Hapus ${item.title}`}
                        >
                          <i aria-hidden className="ri-delete-bin-6-line text-[16px]" />
                        </button>
                      </div>
                      <p className="mt-1 text-[0.84rem] text-ink-soft">
                        {item.campus || "Kampus belum diisi"}
                      </p>

                      <div className="mt-4 flex gap-1">
                        {item.segments.map((s) => (
                          <span
                            key={s.key}
                            title={`${s.label}: ${s.filled ? "selesai" : "kosong"}`}
                            className={`h-1.5 flex-1 rounded-full ${s.filled ? "bg-ink" : "bg-ice"}`}
                          >
                            <span className="sr-only">
                              {s.label} {s.filled ? "selesai" : "kosong"}
                            </span>
                          </span>
                        ))}
                      </div>

                      <div className="mt-4 flex items-center justify-between border-t border-[color:var(--color-line)] pt-3">
                        <span className="meta">
                          {done}/7 · {relative(item.updated_at)}
                        </span>
                        <span className="text-[0.82rem] font-bold text-ink">
                          Lanjutkan <i aria-hidden className="ri-arrow-right-line" />
                        </span>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </main>
        </div>
      </div>

      <dialog
        ref={newRef}
        onClose={() => setNewOpen(false)}
        className="m-auto w-[min(440px,calc(100vw-2rem))] rounded-2xl bg-transparent p-0 backdrop:bg-[rgba(39,35,67,0.38)]"
      >
        {newOpen && (
          <div className="relative overflow-hidden rounded-2xl border border-[color:var(--color-line)] bg-canvas p-6 shadow-[0_30px_70px_-30px_rgba(39,35,67,0.45)]">
            <h2 className="text-[1.25rem] font-extrabold tracking-[-0.02em]">Makalah baru</h2>
            <p className="mt-1 text-[0.88rem] text-ink-soft">
              Judul bisa diubah kapan saja. Cover mengikuti judul ini.
            </p>
            <form
              className="mt-4"
              onSubmit={(e) => {
                e.preventDefault();
                void create();
              }}
            >
              <label className="label mb-1.5 block" htmlFor="new-title">
                Judul makalah
              </label>
              <input
                id="new-title"
                className="field"
                autoFocus
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Analisis …"
                required
                minLength={4}
              />
              <div className="mt-5 flex justify-end gap-2">
                <button type="button" onClick={() => setNewOpen(false)} className="btn btn-ghost btn-sm">
                  Batal
                </button>
                <button type="submit" className="btn btn-ink btn-sm" disabled={busy}>
                  {busy ? "Membuat…" : "Buat dan buka"}
                </button>
              </div>
            </form>
          </div>
        )}
      </dialog>

      <dialog
        ref={confirmRef}
        onClose={() => setConfirm(null)}
        className="m-auto w-[min(400px,calc(100vw-2rem))] rounded-2xl border border-[color:var(--color-line)] bg-white p-6 shadow-[0_30px_60px_-20px_rgba(39,35,67,0.4)] backdrop:bg-[rgba(39,35,67,0.38)]"
      >
        <h2 className="text-[1.1rem] font-extrabold">Hapus makalah ini?</h2>
        <p className="mt-1.5 text-[0.88rem] leading-relaxed text-ink-soft">
          “{confirm?.title}” beserta semua bab dan sitasinya akan dihapus permanen.
        </p>
        <div className="mt-5 flex justify-end gap-2">
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => {
              confirmRef.current?.close();
              setConfirm(null);
            }}
          >
            Simpan saja
          </button>
          <button type="button" className="btn btn-ink btn-sm" onClick={() => confirm && void remove(confirm)}>
            Hapus permanen
          </button>
        </div>
      </dialog>
    </div>
  );
}
