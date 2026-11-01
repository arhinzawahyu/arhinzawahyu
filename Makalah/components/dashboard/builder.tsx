"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Paper, type PaperMeta } from "../paper";
import { toast } from "../toast";
import { puebiCheck, type CitationInput } from "@/lib/puebi";

type Section = { section_key: string; section_title: string; content_markdown: string };
type Citation = { id: string; source_type: string; formatted_text: string };

type ChapterSub = { judul: string; sub?: string[] };
type Chapter = { judul: string; subbab: (string | ChapterSub)[] };

type Doc = {
  id: string;
  title: string;
  campus_name: string;
  faculty: string;
  course: string;
  lecturer: string;
  group_name: string;
  class_name: string;
  members: string;
  margin: string;
  page_number_pos: string;
  logo_path: string;
  chapters: string;
  author_name: string;
  nim: string;
  program: string;
  city: string;
  year: string;
  step: number;
  sections: Section[];
  citations: Citation[];
};

const STEPS = [
  { n: 1, label: "Margin" },
  { n: 2, label: "Logo" },
  { n: 3, label: "Judul" },
  { n: 4, label: "Anggota & NIM" },
  { n: 5, label: "Kampus" },
  { n: 6, label: "Bab" },
  { n: 7, label: "Nomor halaman" },
  { n: 8, label: "Isi & Ekspor" },
];

const PREVIEWS = [
  { key: "cover", label: "Cover" },
  { key: "bab1", label: "BAB I" },
  { key: "bab2", label: "BAB II" },
  { key: "bab3", label: "BAB III" },
  { key: "pustaka", label: "Pustaka" },
];

const MARGINS = [
  { v: "4-4-3-3", label: "4-4-3-3", hint: "kiri 4 · atas 4 · kanan 3 · bawah 3" },
  { v: "4-3-3-3", label: "4-3-3-3", hint: "kiri 4 · atas 3 · kanan 3 · bawah 3" },
];

const POSISI = [
  { v: "kiri_atas", label: "Kiri atas" },
  { v: "kanan_atas", label: "Kanan atas" },
  { v: "kanan_bawah", label: "Kanan bawah" },
  { v: "kiri_bawah", label: "Kiri bawah" },
  { v: "tengah_atas", label: "Tengah atas" },
  { v: "tengah_bawah", label: "Tengah bawah" },
];

function validMargin(s: string) {
  const nums = s.split(/[-,;\s]+/).map((x) => parseFloat(x.replace(",", "."))).filter((n) => Number.isFinite(n));
  return nums.length === 4 && nums.every((n) => n >= 1 && n <= 6);
}

const parseChapters = (raw: string): Chapter[] => {
  try {
    const a = JSON.parse(raw || "[]") as unknown;
    return Array.isArray(a) ? (a as Chapter[]) : [];
  } catch { return []; }
};

export function Builder({ initial }: { initial: Doc }) {
  const [meta, setMeta] = useState({
    title: initial.title,
    campus_name: initial.campus_name,
    faculty: (initial as Doc).faculty ?? "",
    course: (initial as Doc).course ?? "",
    lecturer: (initial as Doc).lecturer ?? "",
    group_name: (initial as Doc).group_name ?? "",
    class_name: (initial as Doc).class_name ?? "",
    members: (initial as Doc).members ?? "",
    margin: (initial as Doc).margin ?? "",
    page_number_pos: (initial as Doc).page_number_pos ?? "",
    logo_path: (initial as Doc).logo_path ?? "",
    author_name: initial.author_name,
    nim: initial.nim,
    program: initial.program,
    city: initial.city,
    year: initial.year,
  });
  const [sections, setSections] = useState<Record<string, string>>(() =>
    Object.fromEntries(initial.sections.map((s) => [s.section_key, s.content_markdown])),
  );
  const [citations, setCitations] = useState<Citation[]>(initial.citations);
  const [step, setStep] = useState(initial.step || 1);
  const [preview, setPreview] = useState("cover");
  const [saving, setSaving] = useState<"idle" | "saving" | "saved">("idle");
  const [customMargin, setCustomMargin] = useState("");
  const [uploading, setUploading] = useState(false);
  const [exporting, setExporting] = useState(false);
  const timer = useRef<number | null>(null);

  const paperMeta: PaperMeta = useMemo(
    () => ({
      title: meta.title,
      campus: meta.campus_name,
      author: meta.author_name,
      nim: meta.nim,
      program: meta.program,
      city: meta.city,
      year: meta.year,
    }),
    [meta],
  );

  const save = useCallback(
    async (patch: Record<string, unknown>, delay = 700) => {
      setSaving("saving");
      if (timer.current) window.clearTimeout(timer.current);
      timer.current = window.setTimeout(async () => {
        const res = await fetch(`/api/v1/makalah/${initial.id}`, {
          method: "PATCH",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(patch),
        });
        setSaving(res.ok ? "saved" : "idle");
        if (!res.ok) toast("Gagal menyimpan. Periksa koneksi.", "error");
      }, delay);
    },
    [initial.id],
  );

  useEffect(() => () => void (timer.current && window.clearTimeout(timer.current)), []);

  function goStep(n: number) {
    setStep(n);
    save({ step: n }, 0);
  }

  function editMeta(key: keyof typeof meta, value: string) {
    setMeta((m) => ({ ...m, [key]: value }));
    save({ [key]: value });
  }

  function editSection(key: string, value: string) {
    setSections((s) => ({ ...s, [key]: value }));
    save({ sections: [{ section_key: key, content_markdown: value }] });
  }

  const chapters = useMemo(() => parseChapters((initial as Doc).chapters ?? ""), [(initial as Doc).chapters]);
  const previewSections = useMemo(() => {
    if (preview === "cover" || preview === "pustaka") return [];
    return [{ section_key: preview, content_markdown: sections[preview] ?? "" }];
  }, [preview, sections]);

  const membersCount = useMemo(() => meta.members.split("\n").map((l) => l.trim()).filter(Boolean).length || 1, [meta.members]);
  const done = [
    Boolean(meta.margin && validMargin(meta.margin)),
    true,
    meta.title.trim().length >= 4,
    true,
    Boolean(meta.campus_name.trim()),
    true,
    Boolean(meta.page_number_pos),
    sections.bab1?.trim() || citations.length > 0,
  ];

  async function uploadLogo(f: File) {
    setUploading(true);
    const form = new FormData();
    form.append("logo", f);
    const res = await fetch("/api/v1/logo", { method: "POST", body: form });
    const data = (await res.json().catch(() => ({}))) as { logo_path?: string; error?: string };
    setUploading(false);
    if (!res.ok || !data.logo_path) {
      toast(data.error ?? "Gagal mengunggah logo.", "error");
      return;
    }
    editMeta("logo_path", data.logo_path);
    toast("Logo terpasang.");
  }

  async function downloadDocx() {
    setExporting(true);
    const res = await fetch(`/api/v1/export-docx?id=${initial.id}`);
    setExporting(false);
    if (!res.ok) {
      const d = (await res.json().catch(() => ({}))) as { error?: string };
      toast(d.error ?? "Gagal membuat .docx.", "error");
      return;
    }
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${(meta.title || "makalah").replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "").toLowerCase() || "makalah"}.docx`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    toast("Makalah .docx diunduh.");
  }

  async function applyDefault(s: string) {
    if (s === "margin") editMeta("margin", "4-4-3-3");
    if (s === "posisi") editMeta("page_number_pos", "tengah_bawah");
    if (s === "logo") editMeta("logo_path", "");
  }

  return (
    <div className="min-h-screen bg-ice/40">
      <header className="sticky top-0 z-40 border-b border-[color:var(--color-line)] bg-canvas">
        <div className="mx-auto flex max-w-[1560px] flex-wrap items-center gap-x-4 gap-y-3 px-4 py-3 sm:px-6">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-[0.85rem] font-bold text-ink-soft transition-colors hover:bg-ice hover:text-ink"
          >
            <i aria-hidden className="ri-arrow-left-line" />
            Makalah
          </Link>
          <h1 className="min-w-0 flex-1 truncate text-[0.98rem] font-extrabold tracking-[-0.01em]">
            {meta.title || "Tanpa judul"}
          </h1>

          <span className="meta hidden sm:block" aria-live="polite">
            {saving === "saving" ? "menyimpan…" : saving === "saved" ? "tersimpan" : ""}
          </span>

          <a href={`/api/v1/export-pdf?id=${initial.id}`} className="btn btn-ghost btn-sm">
            <i aria-hidden className="ri-file-pdf-2-line text-[16px]" />
            PDF
          </a>
          <button type="button" onClick={() => void downloadDocx()} className="btn btn-ink btn-sm" disabled={exporting}>
            <i aria-hidden className={exporting ? "ri-loader-4-line animate-spin" : "ri-file-word-2-line text-[16px]"} />
            {exporting ? "Membuat…" : "Ekspor .docx"}
          </button>
        </div>

        <nav
          aria-label="Langkah penyusunan"
          className="mx-auto max-w-[1560px] overflow-x-auto px-4 pb-3 [mask-image:linear-gradient(to_right,black_82%,transparent)] sm:px-6 sm:[mask-image:none]"
        >
          <ol className="flex min-w-max items-center gap-2">
            {STEPS.map(({ n, label }) => {
              const active = step === n;
              return (
                <li key={n} className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => goStep(n)}
                    data-step={n}
                    aria-current={active ? "step" : undefined}
                    className={`flex items-center gap-2 rounded-xl border px-3 py-1.5 text-[0.82rem] font-bold transition-all ${
                      active
                        ? "border-ink bg-ink text-white shadow-[0_3px_0_#100e22]"
                        : "border-[color:var(--color-line)] bg-white text-ink-soft hover:text-ink"
                    }`}
                  >
                    <span
                      className={`grid size-5 place-items-center rounded-full text-[0.68rem] ${
                        done[n - 1]
                          ? active
                            ? "bg-white text-ink"
                            : "bg-mint text-ink"
                          : active
                            ? "bg-white/20 text-white"
                            : "bg-ice text-ink-muted"
                      }`}
                    >
                      {done[n - 1] ? <i aria-hidden className="ri-check-line" /> : n}
                    </span>
                    {label}
                  </button>
                  {n < STEPS.length && <span className="h-px w-4 bg-[color:var(--color-line)]" aria-hidden />}
                </li>
              );
            })}
          </ol>
        </nav>
      </header>

      <div className="mx-auto grid max-w-[1560px] gap-6 px-4 py-6 sm:px-6 lg:grid-cols-12">
        <div className="lg:col-span-6 xl:col-span-7">
          {step === 1 && <P1 margin={meta.margin} custom={customMargin} setCustom={setCustomMargin} onPick={(v) => editMeta("margin", v)} onDefault={() => void applyDefault("margin")} onNext={() => goStep(2)} />}
          {step === 2 && <P2 logoPath={meta.logo_path} uploading={uploading} onFile={(f) => void uploadLogo(f)} onClear={() => void applyDefault("logo")} onNext={() => goStep(3)} onPrev={() => goStep(1)} />}
          {step === 3 && (
            <section aria-labelledby="s3" className="anim-rise rounded-2xl border border-[color:var(--color-line)] bg-white p-5 sm:p-6">
              <h2 id="s3" className="text-[1.15rem] font-extrabold tracking-[-0.02em]">Pertanyaan 3/7 — Judul makalah kamu apa?</h2>
              <p className="mt-1 text-[0.88rem] text-ink-soft">Judul dipakai persis seperti diketik. Skrip menulisnya kapital di sampul.</p>
              <label className="label mt-5 mb-1.5 block" htmlFor="f-title">Judul makalah</label>
              <input id="f-title" className="field" value={meta.title} onChange={(e) => editMeta("title", e.target.value)} placeholder="[Judul Makalah]" />
              <div className="mt-5 flex justify-between">
                <button type="button" onClick={() => goStep(2)} className="btn btn-ghost btn-sm"><i aria-hidden className="ri-arrow-left-line" /> Kembali</button>
                <button type="button" onClick={() => goStep(4)} className="btn btn-ink btn-sm" disabled={meta.title.trim().length < 4}>Lanjut <i aria-hidden className="ri-arrow-right-line" /></button>
              </div>
            </section>
          )}
          {step === 4 && (
            <section aria-labelledby="s4" className="anim-rise rounded-2xl border border-[color:var(--color-line)] bg-white p-5 sm:p-6">
              <h2 id="s4" className="text-[1.15rem] font-extrabold tracking-[-0.02em]">Pertanyaan 4/7 — Nama anggota & NIM</h2>
              <p className="mt-1 text-[0.88rem] text-ink-soft">Satu orang per baris, format: Nama – NIM. Maksimal 12 anggota. Satu anggota = makalah perorangan. Kosong? Ketik “default” atau lanjutkan.</p>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="label mb-1.5 block" htmlFor="f-members">Anggota (Nama – NIM)</label>
                  <textarea id="f-members" className="field min-h-[140px] resize-y" value={meta.members} onChange={(e) => editMeta("members", e.target.value)} placeholder={"Ahmad Fauzi – 2201010001\nCitra Lestari – 2201010003"} />
                  <p className="meta mt-1">{membersCount} anggota · {membersCount === 1 ? "perorangan (saya/Penulis)" : "kelompok (kami/Penyusun)"}</p>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="label mb-1.5 block" htmlFor="f-group">Kelompok (opsional)</label>
                    <input id="f-group" className="field" value={meta.group_name} onChange={(e) => editMeta("group_name", e.target.value)} placeholder="3" />
                  </div>
                  <div>
                    <label className="label mb-1.5 block" htmlFor="f-class">Kelas (opsional)</label>
                    <input id="f-class" className="field" value={meta.class_name} onChange={(e) => editMeta("class_name", e.target.value)} placeholder="2B" />
                  </div>
                </div>
              </div>
              <div className="mt-5 flex justify-between">
                <button type="button" onClick={() => goStep(3)} className="btn btn-ghost btn-sm"><i aria-hidden className="ri-arrow-left-line" /> Kembali</button>
                <button type="button" onClick={() => goStep(5)} className="btn btn-ink btn-sm">Lanjut <i aria-hidden className="ri-arrow-right-line" /></button>
              </div>
            </section>
          )}
          {step === 5 && (
            <section aria-labelledby="s5" className="anim-rise rounded-2xl border border-[color:var(--color-line)] bg-white p-5 sm:p-6">
              <h2 id="s5" className="text-[1.15rem] font-extrabold tracking-[-0.02em]">Pertanyaan 5/7 — Kamu dari universitas mana?</h2>
              <p className="mt-1 text-[0.88rem] text-ink-soft">Yang tidak tahu boleh dikosongkan — skrip pasang placeholder […]. Jangan menebak.</p>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="label mb-1.5 block" htmlFor="f-campus">Universitas</label>
                  <input id="f-campus" className="field" value={meta.campus_name} onChange={(e) => editMeta("campus_name", e.target.value)} placeholder="Universitas Hasanuddin" />
                </div>
                <div>
                  <label className="label mb-1.5 block" htmlFor="f-faculty">Fakultas</label>
                  <input id="f-faculty" className="field" value={meta.faculty} onChange={(e) => editMeta("faculty", e.target.value)} placeholder="Hukum" />
                </div>
                <div>
                  <label className="label mb-1.5 block" htmlFor="f-program">Program Studi</label>
                  <input id="f-program" className="field" value={meta.program} onChange={(e) => editMeta("program", e.target.value)} placeholder="Ilmu Hukum" />
                </div>
                <div>
                  <label className="label mb-1.5 block" htmlFor="f-course">Mata Kuliah</label>
                  <input id="f-course" className="field" value={meta.course} onChange={(e) => editMeta("course", e.target.value)} placeholder="[Nama Mata Kuliah]" />
                </div>
                <div>
                  <label className="label mb-1.5 block" htmlFor="f-lecturer">Dosen Pengampu</label>
                  <input id="f-lecturer" className="field" value={meta.lecturer} onChange={(e) => editMeta("lecturer", e.target.value)} placeholder="[Nama Dosen, Gelar]" />
                </div>
                <div>
                  <label className="label mb-1.5 block" htmlFor="f-author">Nama penulis (fallback)</label>
                  <input id="f-author" className="field" value={meta.author_name} onChange={(e) => editMeta("author_name", e.target.value)} />
                </div>
                <div>
                  <label className="label mb-1.5 block" htmlFor="f-nim">NIM (fallback)</label>
                  <input id="f-nim" className="field" value={meta.nim} onChange={(e) => editMeta("nim", e.target.value)} />
                </div>
                <div>
                  <label className="label mb-1.5 block" htmlFor="f-city">Kota</label>
                  <input id="f-city" className="field" value={meta.city} onChange={(e) => editMeta("city", e.target.value)} />
                </div>
                <div>
                  <label className="label mb-1.5 block" htmlFor="f-year">Tahun</label>
                  <input id="f-year" className="field" value={meta.year} onChange={(e) => editMeta("year", e.target.value)} inputMode="numeric" />
                </div>
              </div>
              <div className="mt-5 flex justify-between">
                <button type="button" onClick={() => goStep(4)} className="btn btn-ghost btn-sm"><i aria-hidden className="ri-arrow-left-line" /> Kembali</button>
                <button type="button" onClick={() => goStep(6)} className="btn btn-ink btn-sm">Lanjut <i aria-hidden className="ri-arrow-right-line" /></button>
              </div>
            </section>
          )}
          {step === 6 && <P6 makalahId={initial.id} rawChapters={(initial as Doc).chapters ?? "[]"} onNext={() => goStep(7)} onPrev={() => goStep(5)} />}
          {step === 7 && <P7 pos={meta.page_number_pos} onPick={(v) => editMeta("page_number_pos", v)} onDefault={() => void applyDefault("posisi")} onNext={() => goStep(8)} onPrev={() => goStep(6)} />}
          {step === 8 && (
            <>
              <BabPanel
                step={8}
                title="Isi bab & ekspor"
                hint="Susun kerangka per bab, cek PUEBI, lalu unduh .docx. Sampul tanpa nomor; depan i, ii, iii; isi 1, 2, 3."
                sectionKey="bab1"
                value={sections.bab1 ?? ""}
                onChange={(v) => editSection("bab1", v)}
                onGenerate={(c) => editSection("bab1", c)}
                extra={
                  <div className="mt-6 space-y-5">
                    {(chapters.length ? chapters : [{ judul: "PEMBAHASAN", subbab: [] }]).map((b, i) => (
                      <div key={i}>
                        <div className="flex items-baseline justify-between">
                          <label className="label" htmlFor={`f-bab${i + 2}`}>
                            Isi BAB {["", "", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"][i + 2] ?? `${i + 2}`} — {(typeof b === "object" && b.judul) || "PEMBAHASAN"}
                          </label>
                          <span className="meta">{countWords(sections[`bab${i + 2}`] ?? "")} kata</span>
                        </div>
                        <textarea
                          id={`f-bab${i + 2}`}
                          className="field mt-1.5 min-h-[120px] resize-y leading-relaxed"
                          value={sections[`bab${i + 2}`] ?? ""}
                          onChange={(e) => editSection(`bab${i + 2}`, e.target.value)}
                          placeholder="Uraikan materi + kutipan (Nama Penulis, Tahun)."
                        />
                      </div>
                    ))}
                    <div>
                      <div className="flex items-baseline justify-between">
                        <label className="label" htmlFor="f-penutup">Kata penutup</label>
                        <span className="meta">{countWords(sections.penutup ?? "")} kata</span>
                      </div>
                      <textarea
                        id="f-penutup"
                        className="field mt-1.5 min-h-[120px] resize-y leading-relaxed"
                        value={sections.penutup ?? ""}
                        onChange={(e) => editSection("penutup", e.target.value)}
                        placeholder="Ucapan terima kasih dan catatan penulis."
                      />
                    </div>
                  </div>
                }
                judul={meta.title}
                onNext={() => void downloadDocx()}
                onPrev={() => goStep(7)}
                cta="Unduh .docx"
              />
              <CitationPanel makalahId={initial.id} citations={citations} setCitations={setCitations} onPrev={() => goStep(7)} onNext={() => void downloadDocx()} />
            </>
          )}
        </div>

        <div className="lg:col-span-6 xl:col-span-5">
          <div className="sticky top-[112px]">
            <div className="flex items-center justify-between pb-2">
              <div className="flex gap-1 overflow-x-auto">
                {PREVIEWS.map((p) => (
                  <button
                    key={p.key}
                    type="button"
                    onClick={() => setPreview(p.key)}
                    aria-pressed={preview === p.key}
                    className={`rounded-lg px-2.5 py-1.5 text-[0.78rem] font-bold transition-colors ${
                      preview === p.key ? "bg-ink text-white" : "text-ink-soft hover:bg-white"
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
              <span className="meta hidden shrink-0 pl-2">a4 · 1:1</span>
            </div>

            <div className="desk rounded-2xl border border-white/70 p-4 shadow-[0_20px_40px_-24px_rgba(39,35,67,0.4)] sm:p-6">
              <div className="mx-auto w-[min(100%,400px)]">
                <div key={preview} className="anim-rise">
                <Paper
                  meta={paperMeta}
                  page={preview === "pustaka" ? "pustaka" : preview === "cover" ? "cover" : "body"}
                  sections={previewSections}
                  citations={citations}
                  guides
                />
                </div>
              </div>
              <p className="mt-3 text-center text-[0.75rem] font-semibold text-ink-soft">
                Pratinjau halaman 1. .docx penuh terisi saat Word dibuka (klik Yes update fields).
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const countWords = (text: string) => (text.trim() ? text.trim().split(/\s+/).length : 0);

function Shell({ n, of, title, hint, children, onPrev, onNext, nextLabel = "Lanjut", nextDisabled = false }: {
  n: number; of: string; title: string; hint: string; children: React.ReactNode; onPrev?: () => void; onNext: () => void; nextLabel?: string; nextDisabled?: boolean;
}) {
  return (
    <section aria-labelledby={`s${n}`} className="anim-rise rounded-2xl border border-[color:var(--color-line)] bg-white p-5 sm:p-6">
      <p className="meta">Pertanyaan {n}/7 — {of}</p>
      <h2 id={`s${n}`} className="mt-1 text-[1.15rem] font-extrabold tracking-[-0.02em]">{title}</h2>
      <p className="mt-1 text-[0.88rem] text-ink-soft">{hint}</p>
      <div className="mt-5">{children}</div>
      <div className="mt-6 flex items-center justify-between">
        {onPrev ? (
          <button type="button" onClick={onPrev} className="btn btn-ghost btn-sm"><i aria-hidden className="ri-arrow-left-line" /> Kembali</button>
        ) : <span />}
        <button type="button" onClick={onNext} className="btn btn-ink btn-sm" disabled={nextDisabled}>
          {nextLabel} <i aria-hidden className="ri-arrow-right-line" />
        </button>
      </div>
    </section>
  );
}

function P1({ margin, custom, setCustom, onPick, onDefault, onNext }: {
  margin: string; custom: string; setCustom: (v: string) => void;
  onPick: (v: string) => void; onDefault: () => void; onNext: () => void;
}) {
  const ok = margin && validMargin(margin);
  return (
    <Shell n={1} of="Margin" title="Margin halaman — urutan Kiri–Atas–Kanan–Bawah (cm)" hint="Pilih A/B atau ketik 4 angka, mis. 3-3-3-3. Bawaan 4-4-3-3. Ketik “default” untuk bawaan." onNext={onNext} nextDisabled={!ok}>
      <div className="grid gap-2">
        {MARGINS.map((m) => (
          <button
            key={m.v}
            type="button"
            onClick={() => onPick(m.v)}
            aria-pressed={margin === m.v}
            className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left transition-colors ${margin === m.v ? "border-ink bg-ice font-bold" : "border-[color:var(--color-line)] hover:bg-ice/60"}`}
          >
            <span>{m.label}</span>
            <span className="meta">{m.hint}</span>
          </button>
        ))}
        <div className={`rounded-xl border px-4 py-3 ${custom && margin === custom && validMargin(custom) ? "border-ink bg-ice" : "border-[color:var(--color-line)]"}`}>
          <label className="label mb-1.5 block" htmlFor="f-margin-c">C. Lainnya (4 angka)</label>
          <div className="flex gap-2">
            <input id="f-margin-c" className="field font-mono" value={custom} onChange={(e) => setCustom(e.target.value)} placeholder="3-3-3-3" inputMode="decimal" />
            <button type="button" className="btn btn-sm shrink-0" onClick={() => validMargin(custom) && onPick(custom)} disabled={!validMargin(custom)}>Pakai</button>
          </div>
          {custom && !validMargin(custom) && <p className="meta mt-1 text-ink">Butuh 4 angka 1–6 cm.</p>}
        </div>
      </div>
      <button type="button" onClick={onDefault} className="meta mt-3 underline underline-offset-2">Pakai bawaan 4-4-3-3</button>
    </Shell>
  );
}

function P2({ logoPath, uploading, onFile, onClear, onNext, onPrev }: {
  logoPath: string; uploading: boolean; onFile: (f: File) => void; onClear: () => void; onNext: () => void; onPrev: () => void;
}) {
  return (
    <Shell n={2} of="Logo" title="Logo kampus" hint="PNG/JPG ≤ 5 MB, otomatis muat 4×4 cm. Kosong = placeholder. Ketik “default” untuk placeholder." onNext={onNext} onPrev={onPrev}>
      <div className="flex flex-wrap gap-2">
        <label className="btn btn-sm cursor-pointer">
          <i aria-hidden className={uploading ? "ri-loader-4-line animate-spin" : "ri-upload-2-line"} />
          {uploading ? "Mengunggah…" : logoPath ? "Ganti logo" : "Lampirkan logo"}
          <input type="file" accept="image/png,image/jpeg" className="sr-only" onChange={(e) => e.target.files?.[0] && onFile(e.target.files[0])} />
        </label>
        {logoPath && (
          <button type="button" onClick={onClear} className="btn btn-ghost btn-sm">
            <i aria-hidden className="ri-image-line" /> Pakai placeholder
          </button>
        )}
      </div>
      <p className="meta mt-2">{logoPath ? "Logo terpasang." : "Placeholder aktif."}</p>
    </Shell>
  );
}

function P6({ makalahId, rawChapters, onNext, onPrev }: {
  makalahId: string; rawChapters: string; onNext: () => void; onPrev: () => void;
}) {
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [list, setList] = useState<Chapter[]>(() => parseChapters(rawChapters));
  const [err, setErr] = useState("");

  useEffect(() => { setList(parseChapters(rawChapters)); }, [rawChapters]);

  async function saveChapters(next: Chapter[]) {
    setList(next);
    setBusy(true);
    const res = await fetch(`/api/v1/makalah/${makalahId}`, {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ chapters: JSON.stringify(next), step: 6 }),
    });
    setBusy(false);
    if (!res.ok) toast("Gagal menyimpan struktur bab.", "error");
  }

  function interpret(input: string): Chapter[] | null {
    const s = input.trim().toLowerCase();
    if (!s || s === "default" || s === "a" || s === "lewati" || s === "skip" || s === "-") {
      return [{ judul: "PEMBAHASAN", subbab: ["", "", "", "", ""] }];
    }
    // "2 judul bab, masing-masing 4 sub" / "3 judul, 5 subjudul"
    const mCount = s.match(/(\d+)\s+judul\s*bab/);
    const mSub = s.match(/(\d+)\s*sub/);
    if (mCount && mSub) {
      const nb = Math.min(8, Math.max(1, parseInt(mCount[1], 10)));
      const ns = Math.min(20, Math.max(1, parseInt(mSub[1], 10)));
      return Array.from({ length: nb }, () => ({ judul: "", subbab: Array.from({ length: ns }, () => "") }));
    }
    if (mCount) {
      const nb = Math.min(8, Math.max(1, parseInt(mCount[1], 10)));
      return Array.from({ length: nb }, () => ({ judul: "", subbab: ["", "", "", "", ""] }));
    }
    // "Bab Konsep Dasar: Pengertian, Sejarah, Jenis"
    const mColon = input.match(/^(?:bab\s+)?([^:]{2,60}):\s*(.+)$/);
    if (mColon) {
      const subs = mColon[2].split(/[,;]/).map((x) => x.trim()).filter(Boolean).slice(0, 20);
      if (subs.length) return [{ judul: mColon[1].trim(), subbab: subs }];
    }
    // daftar judul dipisah baris/koma → tiap judul 5 sub
    const items = input.split(/[\n;]+/).map((x) => x.trim()).filter(Boolean).slice(0, 8);
    if (items.length >= 2) return items.map((j) => ({ judul: j.replace(/^bab\s+/i, ""), subbab: ["", "", "", "", ""] }));
    if (items.length === 1 && items[0].length > 3 && !/^\d+$/.test(items[0])) {
      return [{ judul: items[0].replace(/^bab\s+/i, ""), subbab: ["", "", "", "", ""] }];
    }
    return null;
  }

  function apply() {
    const r = interpret(text);
    if (!r) { setErr("Tidak terbaca. Contoh: “2 judul bab, masing-masing 4 sub judul”. Ulangi sekali, lalu bawaan dipakai."); return; }
    setErr("");
    void saveChapters(r);
    setText("");
  }

  const totalSub = list.reduce((a, b) => a + (Array.isArray(b.subbab) ? b.subbab.length : 0), 0);

  return (
    <Shell n={6} of="Bab" title="Berapa judul bab & sub judul?" hint="BAB I Pendahuluan dan BAB Penutup otomatis — jangan dihitung. Bawaan: 1 bab PEMBAHASAN + 5 subbab. Ketik “default” untuk bawaan." onNext={onNext} onPrev={onPrev} nextDisabled={busy}>
      <div className="grid gap-2">
        <button type="button" onClick={() => void saveChapters([{ judul: "PEMBAHASAN", subbab: ["", "", "", "", ""] }])} className="flex items-center justify-between rounded-xl border border-[color:var(--color-line)] px-4 py-3 text-left hover:bg-ice/60">
          <span className="font-bold">A. Default — 1 judul bab, 5 sub judul</span>
        </button>
        <div className="rounded-xl border border-[color:var(--color-line)] px-4 py-3">
          <label className="label mb-1.5 block" htmlFor="f-bab-c">B. Custom — mis. “2 judul bab, masing-masing 4 sub judul”</label>
          <div className="flex gap-2">
            <input id="f-bab-c" className="field" value={text} onChange={(e) => setText(e.target.value)} placeholder="2 judul bab, masing-masing 4 sub judul" />
            <button type="button" className="btn btn-sm shrink-0" onClick={apply} disabled={busy || !text.trim()}>Tafsirkan</button>
          </div>
          {err && <p className="meta mt-1 text-ink">{err}</p>}
        </div>
      </div>
      <div className="meta mt-3">{list.length ? `${list.length} bab pembahasan · ${totalSub} subbab` : "Belum ada struktur — bawaan dipakai saat ekspor."}</div>
      {list.length > 0 && (
        <ul className="mt-2 space-y-1.5">
          {list.map((b, i) => (
            <li key={i} className="rounded-lg bg-ice/70 px-3 py-2 text-[0.84rem]">
              <span className="font-bold">BAB {["", "", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"][i + 2] ?? i + 2} {(typeof b.judul === "string" && b.judul) || "[JUDUL BAB]"}</span>
              <span className="text-ink-soft"> · {(Array.isArray(b.subbab) ? b.subbab.length : 0)} subbab</span>
            </li>
          ))}
        </ul>
      )}
    </Shell>
  );
}

function P7({ pos, onPick, onDefault, onNext, onPrev }: {
  pos: string; onPick: (v: string) => void; onDefault: () => void; onNext: () => void; onPrev: () => void;
}) {
  return (
    <Shell n={7} of="Nomor" title="Nomor halaman di sebelah mana?" hint="Sampul tanpa nomor · depan i, ii, iii · isi 1, 2, 3. Bawaan tengah bawah. Kata (“kanan bawah”) juga diterima." onNext={onNext} onPrev={onPrev} nextDisabled={!pos}>
      <div className="grid gap-2 sm:grid-cols-2">
        {POSISI.map((p, i) => (
          <button
            key={p.v}
            type="button"
            onClick={() => onPick(p.v)}
            aria-pressed={pos === p.v}
            className={`rounded-xl border px-4 py-3 text-left transition-colors ${pos === p.v ? "border-ink bg-ice font-bold" : "border-[color:var(--color-line)] hover:bg-ice/60"}`}
          >
            {i + 1}. {p.label}
          </button>
        ))}
      </div>
      <button type="button" onClick={onDefault} className="meta mt-3 underline underline-offset-2">Pakai bawaan tengah bawah</button>
    </Shell>
  );
}

function BabPanel({
  step,
  title,
  hint,
  sectionKey,
  value,
  onChange,
  onGenerate,
  extra,
  judul,
  onNext,
  onPrev,
  cta = "Unduh .docx",
}: {
  step: number;
  title: string;
  hint: string;
  sectionKey: string;
  value: string;
  onChange: (v: string) => void;
  onGenerate: (content: string) => void;
  extra?: React.ReactNode;
  judul: string;
  onNext: () => void;
  onPrev: () => void;
  cta?: string;
}) {
  const [pending, setPending] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [applyFix, setApplyFix] = useState(false);
  const findings = useMemo(() => puebiCheck(value).findings, [value]);

  async function generate() {
    setBusy(true);
    const kind = sectionKey === "bab2" ? "bab2" : sectionKey === "bab3" ? "bab3" : "bab1";
    const res = await fetch("/api/v1/generate-content", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ mode: "skeleton", kind, judul, topik: judul }),
    });
    const data = (await res.json().catch(() => ({}))) as { content?: string; error?: string };
    setBusy(false);
    setPending(null);
    if (!res.ok || !data.content) {
      toast(data.error ?? "Gagal menyusun kerangka.", "error");
      return;
    }
    onGenerate(data.content);
    toast("Kerangka terisi. Sunting agar sesuai data Anda.");
  }

  return (
    <section aria-labelledby={`s${step}`} className="anim-rise rounded-2xl border border-[color:var(--color-line)] bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 id={`s${step}`} className="text-[1.15rem] font-extrabold tracking-[-0.02em]">
            {title}
          </h2>
          <p className="mt-1 text-[0.88rem] text-ink-soft">{hint}</p>
        </div>
        <span className="meta">{countWords(value)} kata</span>
      </div>

      {pending === null ? (
        <button
          type="button"
          className="btn btn-ghost btn-sm mt-4"
          disabled={busy}
          onClick={() => (value.trim() ? setPending("ask") : void generate())}
        >
          <i aria-hidden className={busy ? "ri-loader-4-line animate-spin" : "ri-sparkling-2-line"} />
          {busy ? "Menyusun…" : "Susun kerangka"}
        </button>
      ) : (
        <div className="mt-4 flex flex-wrap items-center gap-2 rounded-xl bg-ice px-3 py-2.5">
          <p className="text-[0.84rem] font-semibold text-ink">Bab ini sudah berisi. Ganti dengan kerangka baru?</p>
          <button type="button" onClick={() => void generate()} className="btn btn-sm">
            Ya, ganti
          </button>
          <button type="button" onClick={() => setPending(null)} className="btn btn-ghost btn-sm">
            Batal
          </button>
        </div>
      )}

      <label className="label mt-5 mb-1.5 block" htmlFor={`f-${sectionKey}`}>
        Isi bab
      </label>
      <textarea
        id={`f-${sectionKey}`}
        className="field min-h-[300px] resize-y font-sans text-[0.95rem] leading-relaxed"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Tulis atau tempel draf di sini. Markdown sederhana didukung: ## untuk sub-judul, 1. untuk daftar."
      />

      {findings.length > 0 && (
        <div className="mt-4 rounded-xl border border-[color:var(--color-line)] bg-ice/60 p-3.5">
          <div className="flex items-center justify-between gap-3">
            <p className="text-[0.85rem] font-extrabold">{findings.length} temuan PUEBI/EYD</p>
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => {
                onChange(puebiCheck(value).fixed);
                setApplyFix(true);
                toast(`${findings.length} perbaikan diterapkan.`);
                window.setTimeout(() => setApplyFix(false), 1600);
              }}
              disabled={applyFix}
            >
              {applyFix ? "Diterapkan" : "Terapkan semua"}
            </button>
          </div>
          <ul className="mt-2 space-y-1.5">
            {findings.slice(0, 4).map((f, i) => (
              <li key={i} className="flex gap-2 text-[0.82rem] text-ink-soft">
                <i aria-hidden className="ri-arrow-right-s-line mt-0.5 text-ink" />
                <span>
                  {f.message} <span className="font-mono text-[0.75rem] text-ink">“{f.sample}”</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {extra}

      <div className="mt-6 flex items-center justify-between">
        <button type="button" onClick={onPrev} className="btn btn-ghost btn-sm">
          <i aria-hidden className="ri-arrow-left-line" /> Kembali
        </button>
        <button type="button" onClick={onNext} className="btn btn-ink btn-sm">
          {cta} <i aria-hidden className="ri-download-2-line" />
        </button>
      </div>
    </section>
  );
}

const EMPTY: CitationInput = {
  authors: "",
  year: "",
  title: "",
  source: "",
  kind: "book",
  city: "",
  volume: "",
  issue: "",
  pages: "",
  doi: "",
  url: "",
};

function CitationPanel({
  makalahId,
  citations,
  setCitations,
  onPrev,
  onNext,
}: {
  makalahId: string;
  citations: Citation[];
  setCitations: (c: Citation[]) => void;
  onPrev: () => void;
  onNext?: () => void;
}) {
  const [form, setForm] = useState<CitationInput>(EMPTY);
  const [style, setStyle] = useState<"apa" | "ieee">("apa");
  const [busy, setBusy] = useState(false);

  function field(key: keyof CitationInput) {
    return {
      value: (form[key] as string) ?? "",
      onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
        setForm((f) => ({ ...f, [key]: e.target.value })),
    };
  }

  async function add(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    const res = await fetch("/api/v1/generate-content", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ mode: "citation", makalahId, citation: form, style }),
    });
    const data = (await res.json().catch(() => ({}))) as { citation?: Citation; error?: string };
    setBusy(false);
    if (!res.ok || !data.citation) {
      toast(data.error ?? "Gagal menyimpan sitasi.", "error");
      return;
    }
    setCitations([...citations, data.citation]);
    setForm(EMPTY);
    toast("Sitasi ditambahkan.");
  }

  async function remove(id: string) {
    const res = await fetch(`/api/v1/generate-content?id=${id}`, { method: "DELETE" });
    if (!res.ok) {
      toast("Gagal menghapus sitasi.", "error");
      return;
    }
    setCitations(citations.filter((c) => c.id !== id));
  }

  return (
    <section aria-labelledby="s8b" className="anim-rise mt-6 rounded-2xl border border-[color:var(--color-line)] bg-white p-5 sm:p-6">
      <h2 id="s8b" className="text-[1.15rem] font-extrabold tracking-[-0.02em]">
        Citation manager
      </h2>
      <p className="mt-1 text-[0.88rem] text-ink-soft">
        Isi data sumber; format APA 7 atau IEEE disusun otomatis dengan indentasi menggantung.
      </p>

      <div className="mt-4 inline-flex rounded-xl bg-ice p-1">
        {(["apa", "ieee"] as const).map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setStyle(s)}
            aria-pressed={style === s}
            className={`rounded-lg px-3 py-1.5 text-[0.8rem] font-bold ${
              style === s ? "bg-white text-ink shadow-[0_1px_0_rgba(39,35,67,0.12)]" : "text-ink-soft"
            }`}
          >
            {s === "apa" ? "APA 7" : "IEEE"}
          </button>
        ))}
      </div>

      <form onSubmit={add} className="mt-4 grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className="label mb-1.5 block" htmlFor="c-authors">
            Penulis <span className="font-normal text-ink-muted">(pisahkan dengan koma)</span>
          </label>
          <input id="c-authors" className="field" required {...field("authors")} placeholder="Budi Santoso, Siti Aminah" />
        </div>
        <div>
          <label className="label mb-1.5 block" htmlFor="c-year">
            Tahun
          </label>
          <input id="c-year" className="field" required {...field("year")} placeholder="2021" inputMode="numeric" />
        </div>
        <div>
          <label className="label mb-1.5 block" htmlFor="c-kind">
            Jenis sumber
          </label>
          <select id="c-kind" className="field" {...field("kind")}>
            <option value="book">Buku</option>
            <option value="journal">Jurnal</option>
            <option value="web">Laman web</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label className="label mb-1.5 block" htmlFor="c-title">
            Judul sumber
          </label>
          <input id="c-title" className="field" required {...field("title")} />
        </div>
        <div className="sm:col-span-2">
          <label className="label mb-1.5 block" htmlFor="c-source">
            {form.kind === "journal" ? "Nama jurnal" : form.kind === "web" ? "Nama situs" : "Penerbit"}
          </label>
          <input id="c-source" className="field" required {...field("source")} />
        </div>

        {form.kind === "journal" && (
          <>
            <div>
              <label className="label mb-1.5 block" htmlFor="c-volume">
                Volume
              </label>
              <input id="c-volume" className="field" {...field("volume")} />
            </div>
            <div>
              <label className="label mb-1.5 block" htmlFor="c-issue">
                Nomor
              </label>
              <input id="c-issue" className="field" {...field("issue")} />
            </div>
            <div>
              <label className="label mb-1.5 block" htmlFor="c-pages">
                Halaman
              </label>
              <input id="c-pages" className="field" {...field("pages")} placeholder="141-158" />
            </div>
            <div>
              <label className="label mb-1.5 block" htmlFor="c-doi">
                DOI
              </label>
              <input id="c-doi" className="field" {...field("doi")} placeholder="10.xxxx/xxxxx" />
            </div>
          </>
        )}

        {form.kind === "book" && (
          <div>
            <label className="label mb-1.5 block" htmlFor="c-city">
              Kota terbit
            </label>
            <input id="c-city" className="field" {...field("city")} />
          </div>
        )}

        {form.kind === "web" && (
          <div className="sm:col-span-2">
            <label className="label mb-1.5 block" htmlFor="c-url">
              Tautan
            </label>
            <input id="c-url" className="field" {...field("url")} placeholder="https://" />
          </div>
        )}

        <div className="sm:col-span-2 flex justify-end">
          <button type="submit" className="btn btn-ink btn-sm" disabled={busy}>
            {busy ? "Menyimpan…" : "Tambah sitasi"}
          </button>
        </div>
      </form>

      <div className="mt-7 border-t border-[color:var(--color-line)] pt-4">
        <div className="flex items-baseline justify-between">
          <h3 className="label">Daftar pustaka ({citations.length})</h3>
          <span className="meta">{style === "apa" ? "apa 7" : "ieee"}</span>
        </div>
        {citations.length === 0 ? (
          <p className="mt-3 rounded-xl border border-dashed border-[color:var(--color-line)] px-3 py-4 text-[0.85rem] text-ink-soft">
            Belum ada sumber. Tambahkan minimal satu agar bab pustaka terisi.
          </p>
        ) : (
          <ul className="mt-3 space-y-2">
            {citations.map((c) => (
              <li key={c.id} className="flex items-start gap-3 rounded-xl bg-ice/50 px-3 py-2.5">
                <p className="flex-1 text-[0.84rem] leading-relaxed text-ink">{c.formatted_text}</p>
                <button
                  type="button"
                  onClick={() => void remove(c.id)}
                  className="grid size-7 shrink-0 place-items-center rounded-md text-ink-muted hover:bg-white hover:text-ink"
                  aria-label={`Hapus sitasi: ${c.formatted_text.slice(0, 40)}`}
                >
                  <i aria-hidden className="ri-close-line text-[15px]" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="mt-6 flex items-center justify-between">
        <button type="button" onClick={onPrev} className="btn btn-ghost btn-sm">
          <i aria-hidden className="ri-arrow-left-line" /> Kembali
        </button>
        {onNext && (
          <button type="button" onClick={onNext} className="btn btn-ink btn-sm">
            <i aria-hidden className="ri-download-2-line" /> Unduh .docx
          </button>
        )}
      </div>
    </section>
  );
}
