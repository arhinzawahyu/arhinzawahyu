import { clientIp, rateLimit } from '@/lib/rate-limit';
import { supabaseServer } from '@/lib/supabase';

const EMAIL = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;
const CATEGORIES = new Set(['kritik', 'saran', 'ide', 'lainnya']);

const str = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

export async function POST(req: Request) {
  if (!rateLimit(clientIp(req), 5, 60_000)) {
    return Response.json({ ok: false, message: 'Terlalu banyak percobaan. Coba lagi dalam satu menit.' }, { status: 429 });
  }

  const body = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body) {
    return Response.json({ ok: false, message: 'Data tidak terbaca. Muat ulang halaman.' }, { status: 400 });
  }

  const kind = str(body.kind, 20);
  const db = supabaseServer();

  if (kind === 'registration') {
    const name = str(body.name, 80);
    const email = str(body.email, 160);
    const division = str(body.division, 60) || null;

    if (name.length < 2 || !EMAIL.test(email)) {
      return Response.json({ ok: false, message: 'Nama minimal 2 karakter dan email harus valid.' }, { status: 422 });
    }
    if (db) {
      const { error } = await db.from('registrations').insert({ name, email, division });
      if (error) {
        return Response.json({ ok: false, message: 'Pendaftaran gagal disimpan. Coba beberapa saat lagi.' }, { status: 502 });
      }
    }
    return Response.json({ ok: true, message: `Terima kasih, ${name}. Tim Humas akan menghubungimu lewat email.` });
  }

  if (kind === 'aspiration') {
    const message = str(body.message, 1000);
    const category = str(body.category, 20);
    const name = str(body.name, 80) || null;

    if (message.length < 10) {
      return Response.json({ ok: false, message: 'Tulis minimal 10 karakter supaya jelas.' }, { status: 422 });
    }
    if (!CATEGORIES.has(category)) {
      return Response.json({ ok: false, message: 'Pilih kategori masukan dulu.' }, { status: 422 });
    }
    if (db) {
      const { error } = await db.from('aspirations').insert({ name, category, message });
      if (error) {
        return Response.json({ ok: false, message: 'Masukan gagal disimpan. Coba beberapa saat lagi.' }, { status: 502 });
      }
    }
    return Response.json({ ok: true, message: 'Masukanmu masuk. Pengurus akan membahasnya di rapat bulanan.' });
  }

  return Response.json({ ok: false, message: 'Jenis formulir tidak dikenal.' }, { status: 400 });
}
