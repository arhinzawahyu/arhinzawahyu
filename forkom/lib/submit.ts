export type SubmitResult = { ok: boolean; message: string };

/** Client-side helper for the two public forms; network failure is a toast, never an alert. */
export async function submitForm(payload: Record<string, unknown>): Promise<SubmitResult> {
  try {
    const res = await fetch('/api/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    return (await res.json()) as SubmitResult;
  } catch {
    return { ok: false, message: 'Jaringan bermasalah. Cek koneksi lalu coba lagi.' };
  }
}
