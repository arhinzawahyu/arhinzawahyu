"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle, Copy } from "@phosphor-icons/react";
import { kategoriAspirasi } from "@/data/forkomContent";
import { alamatSekretariat, kanalResmi } from "@/data/siteConfig";
import type { AspirasiFormPayload } from "@/types/forkom";

type FieldErrors = Partial<Record<keyof AspirasiFormPayload, string>>;

const kosong: AspirasiFormPayload = { nama: "", nim: "", kategori: "", pesan: "" };

function ringkasan(data: AspirasiFormPayload): string {
  return [
    `Nama: ${data.nama || "Anonim"}`,
    `NIM/Angkatan: ${data.nim}`,
    `Kategori: ${data.kategori}`,
    "",
    data.pesan,
  ].join("\n");
}

export function AspirasiKontakSection() {
  const [form, setForm] = useState<AspirasiFormPayload>(kosong);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "loading" | "sukses">("idle");
  const [salin, setSalin] = useState<"idle" | "berhasil" | "gagal">("idle");
  const [terkirim, setTerkirim] = useState<AspirasiFormPayload | null>(null);

  const validate = (data: AspirasiFormPayload): FieldErrors => {
    const next: FieldErrors = {};
    if (data.nim.trim().length < 4) {
      next.nim = "Isi NIM atau angkatan minimal 4 karakter, contoh 2024.";
    }
    if (!data.kategori) {
      next.kategori = "Pilih kategori tujuan aspirasi.";
    }
    if (data.pesan.trim().length < 20) {
      next.pesan = "Tuliskan aspirasi minimal 20 karakter agar bisa ditindaklanjuti.";
    }
    return next;
  };

  const update = (field: keyof AspirasiFormPayload, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus("idle");
      return;
    }

    setStatus("loading");
    setSalin("idle");
    window.setTimeout(() => {
      setTerkirim(form);
      setStatus("sukses");
      setForm(kosong);
    }, 500);
  };

  const salinRingkasan = async () => {
    if (!terkirim) return;
    try {
      await navigator.clipboard.writeText(ringkasan(terkirim));
      setSalin("berhasil");
    } catch {
      setSalin("gagal");
    }
  };

  return (
    <section
      id="aspirasi"
      aria-labelledby="judul-aspirasi"
      className="border-b border-hairline bg-muted py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto grid w-full max-w-[1180px] grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-10">
        <div className="lg:col-span-5">
          <h2
            id="judul-aspirasi"
            className="max-w-[20ch] font-display text-[clamp(1.75rem,3.4vw,2.75rem)] font-extrabold leading-[1.12] tracking-[-0.025em] text-ink"
          >
            Sampaikan usulan atau evaluasi akademik
          </h2>
          <p className="mt-4 max-w-[44ch] text-[16px] leading-[1.7] text-ink-soft">
            Aspirasi dirangkum pada laporan berkala ke koordinator program studi.
            Nama boleh dikosongkan bila ingin anonim.
          </p>

          <dl className="mt-9 space-y-6 border-t border-hairline pt-6">
            <div>
              <dt className="text-[12px] font-medium text-ink-soft">Sekretariat</dt>
              <dd className="mt-1 text-[15px] leading-[1.6] text-ink">{alamatSekretariat}</dd>
            </div>
            {kanalResmi.map((kanal) => (
              <div key={kanal.label}>
                <dt className="text-[12px] font-medium text-ink-soft">
                  {kanal.label}
                </dt>
                <dd className="mt-1 text-[15px] leading-[1.6] text-ink">
                  {kanal.href ? (
                    <a
                      href={kanal.href}
                      className="inline-flex min-h-[44px] items-center break-all text-cobalt underline decoration-cobalt/30 underline-offset-4 hover:decoration-cobalt"
                    >
                      {kanal.keterangan}
                    </a>
                  ) : (
                    <span className="flex flex-wrap items-center gap-2">
                      <span>{kanal.keterangan}</span>
                      <span className="text-[12px] text-ink-soft">
                        belum dipublikasikan
                      </span>
                    </span>
                  )}
                </dd>
              </div>
            ))}
            <div>
              <dt className="text-[12px] font-medium text-ink-soft">
                Waktu tindak lanjut
              </dt>
              <dd className="mt-1 text-[15px] leading-[1.6] text-ink">
                Rekapitulasi dibuka setiap akhir semester, sebelum rapat evaluasi
                program studi.
              </dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-7">
          <form
            onSubmit={onSubmit}
            noValidate
            className="rounded-[16px] border border-hairline bg-card p-6 sm:p-8"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="nama" className="block text-[13px] font-semibold text-ink">
                  Nama lengkap <span className="font-normal text-ink-soft">(opsional)</span>
                </label>
                <input
                  id="nama"
                  name="nama"
                  type="text"
                  autoComplete="name"
                  value={form.nama}
                  onChange={(event) => update("nama", event.target.value)}
                  className="mt-2 min-h-[44px] w-full rounded-[12px] border border-hairline bg-canvas px-4 text-[15px] text-ink placeholder:text-ink-soft/70"
                  placeholder="Boleh dikosongkan"
                />
              </div>

              <div>
                <label htmlFor="nim" className="block text-[13px] font-semibold text-ink">
                  NIM / Angkatan
                </label>
                <input
                  id="nim"
                  name="nim"
                  type="text"
                  inputMode="numeric"
                  autoComplete="off"
                  required
                  aria-invalid={Boolean(errors.nim)}
                  aria-describedby={errors.nim ? "error-nim" : undefined}
                  value={form.nim}
                  onChange={(event) => update("nim", event.target.value)}
                  className={`mt-2 min-h-[44px] w-full rounded-[12px] border bg-canvas px-4 text-[15px] text-ink placeholder:text-ink-soft/70 ${
                    errors.nim ? "border-red-700" : "border-hairline"
                  }`}
                  placeholder="Contoh: 2024"
                />
                {errors.nim ? (
                  <p id="error-nim" className="mt-1.5 text-[12.5px] font-medium text-red-700">
                    {errors.nim}
                  </p>
                ) : null}
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor="kategori" className="block text-[13px] font-semibold text-ink">
                Kategori tujuan
              </label>
              <select
                id="kategori"
                name="kategori"
                required
                aria-invalid={Boolean(errors.kategori)}
                aria-describedby={errors.kategori ? "error-kategori" : undefined}
                value={form.kategori}
                onChange={(event) => update("kategori", event.target.value)}
                className={`mt-2 min-h-[44px] w-full rounded-[12px] border bg-canvas px-3.5 text-[15px] text-ink ${
                  errors.kategori ? "border-red-700" : "border-hairline"
                }`}
              >
                <option value="">Pilih kategori</option>
                {kategoriAspirasi.map((kategori) => (
                  <option key={kategori} value={kategori}>
                    {kategori}
                  </option>
                ))}
              </select>
              {errors.kategori ? (
                <p id="error-kategori" className="mt-1.5 text-[12.5px] font-medium text-red-700">
                  {errors.kategori}
                </p>
              ) : null}
            </div>

            <div className="mt-5">
              <label htmlFor="pesan" className="block text-[13px] font-semibold text-ink">
                Isi pesan
              </label>
              <textarea
                id="pesan"
                name="pesan"
                required
                rows={5}
                aria-invalid={Boolean(errors.pesan)}
                aria-describedby={errors.pesan ? "error-pesan" : "bantuan-pesan"}
                value={form.pesan}
                onChange={(event) => update("pesan", event.target.value)}
                className={`mt-2 w-full rounded-[12px] border bg-canvas px-4 py-3 text-[15px] leading-relaxed text-ink placeholder:text-ink-soft/70 ${
                  errors.pesan ? "border-red-700" : "border-hairline"
                }`}
                placeholder="Tuliskan usulan riset, evaluasi perkuliahan, atau ajakan kolaborasi."
              />
              {errors.pesan ? (
                <p id="error-pesan" className="mt-1.5 text-[12.5px] font-medium text-red-700">
                  {errors.pesan}
                </p>
              ) : (
                <p id="bantuan-pesan" className="mt-1.5 text-[12.5px] text-ink-soft">
                  Minimal 20 karakter. Jangan sertakan data pribadi yang tidak perlu.
                </p>
              )}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                type="submit"
                disabled={status === "loading"}
                className="inline-flex min-h-[48px] cursor-pointer items-center justify-center rounded-[12px] bg-cobalt px-6 text-sm font-semibold text-white transition-colors hover:bg-electric disabled:cursor-wait disabled:opacity-70"
              >
                {status === "loading" ? "Menyiapkan ringkasan..." : "Kirim Aspirasi"}
              </button>
              <p className="max-w-[36ch] text-[12.5px] leading-relaxed text-ink-soft">
                Formulir berjalan dalam mode simulasi sampai backend aspirasi
                aktif. Tidak ada data yang dikirim atau disimpan.{" "}
                <a
                  href="/legal#privasi"
                  className="text-cobalt underline decoration-cobalt/30 underline-offset-2 hover:decoration-cobalt"
                >
                  Kebijakan privasi
                </a>
              </p>
            </div>

            <div aria-live="polite">
              {status === "sukses" && terkirim ? (
                <div className="mt-5 rounded-[12px] border border-cobalt/20 bg-cobalt/5 p-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle
                      size={20}
                      weight="bold"
                      aria-hidden="true"
                      className="mt-0.5 shrink-0 text-cobalt"
                    />
                    <p className="text-[13.5px] leading-relaxed text-ink">
                      Ringkasan aspirasi sudah disiapkan. Belum ada backend yang
                      menerima kiriman, jadi salin ringkasan ini lalu serahkan ke
                      Sekretariat saat kanal resmi dibuka.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={salinRingkasan}
                    className="mt-3 inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-[12px] border border-ink/15 bg-card px-4 text-[13px] font-semibold text-ink hover:border-cobalt hover:text-cobalt"
                  >
                    <Copy size={16} weight="bold" aria-hidden="true" />
                    Salin Ringkasan Aspirasi
                  </button>
                  {salin === "berhasil" ? (
                    <p className="mt-2 text-[12.5px] text-cobalt">Ringkasan disalin ke papan klip.</p>
                  ) : null}
                  {salin === "gagal" ? (
                    <p className="mt-2 text-[12.5px] text-red-700">
                      Penyalinan ditolak browser. Pilih teks ringkasan secara manual.
                    </p>
                  ) : null}
                  <pre className="mt-3 max-h-40 overflow-auto whitespace-pre-wrap rounded-[8px] border border-hairline bg-card p-3 font-mono text-[12px] leading-[1.6] text-ink">
                    {ringkasan(terkirim)}
                  </pre>
                </div>
              ) : null}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
