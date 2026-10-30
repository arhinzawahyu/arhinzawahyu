'use client';

import { useState } from 'react';
import Toast, { useToast } from './Toast';
import { submitForm } from '@/lib/submit';

const categories = [
  { value: 'kritik', label: 'Kritik' },
  { value: 'saran', label: 'Saran' },
  { value: 'ide', label: 'Ide kegiatan' },
  { value: 'lainnya', label: 'Lainnya' },
];

export default function AspirationForm() {
  const [pending, setPending] = useState(false);
  const { toast, show, clear } = useToast();

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formEl = e.currentTarget;
    const data = new FormData(formEl);

    setPending(true);
    const res = await submitForm({
      kind: 'aspiration',
      name: data.get('name'),
      category: data.get('category'),
      message: data.get('message'),
    });
    setPending(false);
    show({ tone: res.ok ? 'ok' : 'error', message: res.message });
    if (res.ok) formEl.reset();
  }

  return (
    <>
      <form onSubmit={onSubmit} className="grid gap-4" noValidate>
        <div className="grid gap-4 sm:grid-cols-2">
          <label>
            <span className="mb-2 block text-sm font-semibold">
              Nama <span className="font-normal text-ink-muted">(opsional)</span>
            </span>
            <input
              name="name"
              autoComplete="name"
              className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm outline-none transition-colors placeholder:text-ink-muted/70 focus:border-primary"
              placeholder="Kosongkan untuk anonim"
            />
          </label>

          <label>
            <span className="mb-2 block text-sm font-semibold">Kategori</span>
            <select
              name="category"
              required
              defaultValue="saran"
              className="w-full appearance-none rounded-xl border border-line bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
            >
              {categories.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <label>
          <span className="mb-2 block text-sm font-semibold">Masukanmu</span>
          <textarea
            name="message"
            required
            minLength={10}
            maxLength={1000}
            rows={5}
            className="w-full resize-y rounded-xl border border-line bg-white px-4 py-3 text-sm leading-relaxed outline-none transition-colors placeholder:text-ink-muted/70 focus:border-primary"
            placeholder="Contoh: tolong tambah sesi latihan competitive programming untuk angkatan 2026."
          />
        </label>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs leading-relaxed text-ink-muted">
            Masukan dibahas di rapat bulanan. Identitas tidak dipublikasikan.
          </p>
          <button type="submit" disabled={pending} className="btn-primary disabled:opacity-60">
            {pending ? 'Mengirim…' : 'Kirim masukan'}
          </button>
        </div>
      </form>
      <Toast toast={toast} onClose={clear} />
    </>
  );
}
