'use client';

import { useState } from 'react';
import Toast, { useToast } from './Toast';
import { submitForm } from '@/lib/submit';
import type { Division } from '@/lib/content';

export default function JoinForm({ divisions }: { divisions: Division[] }) {
  const [pending, setPending] = useState(false);
  const { toast, show, clear } = useToast();

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formEl = e.currentTarget;
    const data = new FormData(formEl);

    setPending(true);
    const res = await submitForm({
      kind: 'registration',
      name: data.get('name'),
      email: data.get('email'),
      division: data.get('division'),
    });
    setPending(false);
    show({ tone: res.ok ? 'ok' : 'error', message: res.message });
    if (res.ok) formEl.reset();
  }

  return (
    <>
      <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2" noValidate>
        <label className="sm:col-span-1">
          <span className="mb-2 block text-sm font-semibold">Nama lengkap</span>
          <input
            name="name"
            required
            minLength={2}
            autoComplete="name"
            className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm outline-none transition-colors placeholder:text-ink-muted/70 focus:border-primary"
            placeholder="Nama kamu"
          />
        </label>

        <label className="sm:col-span-1">
          <span className="mb-2 block text-sm font-semibold">Email kampus</span>
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm outline-none transition-colors placeholder:text-ink-muted/70 focus:border-primary"
            placeholder="nama@kampus.ac.id"
          />
        </label>

        <label className="sm:col-span-2">
          <span className="mb-2 block text-sm font-semibold">Divisi yang diminati</span>
          <select
            name="division"
            className="w-full appearance-none rounded-xl border border-line bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
          >
            <option value="">Belum menentukan</option>
            {divisions.map((d) => (
              <option key={d.slug} value={d.slug}>
                {d.name}
              </option>
            ))}
          </select>
        </label>

        <button type="submit" disabled={pending} className="btn-primary sm:col-span-2 disabled:opacity-60">
          {pending ? 'Mengirim…' : 'Kirim pendaftaran'}
        </button>
      </form>
      <Toast toast={toast} onClose={clear} />
    </>
  );
}
