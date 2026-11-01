import {
  AlignmentType,
  Document,
  Footer,
  Header,
  HeadingLevel,
  ImageRun,
  LineRuleType,
  NumberFormat,
  Packer,
  PageNumber,
  Paragraph,
  SectionType,
  Table,
  TableCell,
  TableOfContents,
  TableRow,
  TextRun,
  type IParagraphOptions,
} from "docx";

export type DocxMargin = { kiri: number; atas: number; kanan: number; bawah: number };
export type DocxMember = { nama: string; nim: string };
export type DocxChapter = { judul: string; subbab: { judul: string; sub: string[] }[] };

export type DocxInput = {
  title: string;
  campus_name: string;
  faculty?: string;
  program: string;
  course?: string;
  lecturer?: string;
  members?: DocxMember[];
  group?: string;
  className?: string;
  city: string;
  year: string;
  margin?: DocxMargin;
  posisiNomor?: string; // kiri_atas | kanan_atas | kanan_bawah | kiri_bawah | tengah_atas | tengah_bawah
  logoBuffer?: Buffer;
  chapters: DocxChapter[];
  sections: { section_key: string; section_title: string; content_markdown: string }[];
  citations: { formatted_text: string }[];
};

const cm = (v: number) => Math.round(v * 567);
const TNR = "Times New Roman";
const roman = (n: number) => {
  const t: [number, string][] = [[1000,"M"],[900,"CM"],[500,"D"],[400,"CD"],[100,"C"],[90,"XC"],[50,"L"],[40,"XL"],[10,"X"],[9,"IX"],[5,"V"],[4,"IV"],[1,"I"]];
  let s = "";
  for (const [v, r] of t) while (n >= v) { s += r; n -= v; }
  return s;
};

const R = (text: string, o: { bold?: boolean; size?: number; italic?: boolean } = {}) =>
  new TextRun({ text, bold: o.bold, italics: o.italic, size: (o.size ?? 12) * 2, font: TNR });
const P = (children: (TextRun | string)[], o: IParagraphOptions = {}) => {
  const ch = children.map((c) => (typeof c === "string" ? R(c) : c));
  return new Paragraph({ children: ch, ...o });
};
const bodyP = (t: string) =>
  P([R(t)], { alignment: AlignmentType.JUSTIFIED, spacing: { line: 360, lineRule: LineRuleType.AUTO }, indent: { firstLine: 720 } });
const C = (t: string, bold = false, size = 12) =>
  P([R(t, { bold, size })], { alignment: AlignmentType.CENTER, spacing: { line: 360, lineRule: LineRuleType.AUTO } });
const H1 = (t: string, brk = false) =>
  P([R(t, { bold: true, size: 14 })], { alignment: AlignmentType.CENTER, heading: HeadingLevel.HEADING_1, spacing: { before: 0, after: 240 }, pageBreakBefore: brk || undefined });
const H2 = (t: string) =>
  P([R(t, { bold: true })], { heading: HeadingLevel.HEADING_2, spacing: { before: 240, after: 0 }, indent: { firstLine: 0 } });
const H3 = (t: string) =>
  P([R(t, { bold: true, italic: true })], { heading: HeadingLevel.HEADING_3, spacing: { before: 120, after: 0 }, indent: { firstLine: 0 } });

const mdInline = (md: string) => md.replace(/\*\*(.+?)\*\*/g, "$1").replace(/\*(.+?)\*/g, "$1").replace(/`([^`]+)`/g, "$1");

function mdBlocks(md: string): Paragraph[] {
  const out: Paragraph[] = [];
  for (const raw of md.trim().split(/\n{2,}/)) {
    const t = raw.trim();
    if (!t) continue;
    if (/^#{1,6}\s+/.test(t)) {
      const depth = (t.match(/^#+/) ?? ["#"])[0].length;
      const title = mdInline(t.replace(/^#{1,6}\s+/, ""));
      out.push(depth >= 3 ? H3(title) : H2(title));
      continue;
    }
    if (/^\d+\.\s/m.test(t)) {
      const items = t.split("\n").map((ln) => ln.replace(/^\d+\.\s*/, "").trim()).filter(Boolean);
      items.forEach((item) =>
        out.push(P([R(item)], {
          numbering: { reference: "makalah-lists", level: 0, instance: 0, restart: false },
          indent: { left: 720, hanging: 360, firstLine: 0 },
          spacing: { line: 360, lineRule: LineRuleType.AUTO },
        })),
      );
      continue;
    }
    out.push(bodyP(mdInline(t.split("\n").join(" "))));
  }
  return out;
}

export function parseChaptersJson(raw: string): DocxChapter[] {
  try {
    const arr = JSON.parse(raw || "[]") as unknown;
    if (!Array.isArray(arr)) return [];
    const out: DocxChapter[] = [];
    for (const b of arr.slice(0, 8)) {
      if (typeof b === "string") { out.push({ judul: b, subbab: [] }); continue; }
      if (b && typeof b === "object") {
        const o = b as { judul?: unknown; subbab?: unknown };
        const subs = Array.isArray(o.subbab) ? o.subbab.slice(0, 20) : [];
        out.push({
          judul: typeof o.judul === "string" ? o.judul : "",
          subbab: subs.map((s) => {
            if (typeof s === "string") return { judul: s, sub: [] };
            if (s && typeof s === "object") {
              const so = s as { judul?: unknown; sub?: unknown };
              const sub2 = Array.isArray(so.sub) ? so.sub.filter((x): x is string => typeof x === "string").slice(0, 15) : [];
              return { judul: typeof so.judul === "string" ? so.judul : "", sub: sub2 };
            }
            return { judul: "", sub: [] };
          }),
        });
      }
    }
    return out;
  } catch { return []; }
}

const stripNum = (s: string) => s.replace(/^\s*BAB\s+[IVXLC\d]+\s*[:.\-–]?\s*/i, "").replace(/^\s*\d+(?:\.\d+)*\.?\s+/, "").trim();

export async function renderDocx(d: DocxInput): Promise<Buffer> {
  const m = d.margin ?? { kiri: 4, atas: 4, kanan: 3, bawah: 3 };
  const margins = { top: cm(m.atas), right: cm(m.kanan), bottom: cm(m.bawah), left: cm(m.kiri) };
  const pos = (d.posisiNomor ?? "tengah_bawah").toLowerCase();
  const top = pos.includes("atas");
  const align = pos.includes("kiri") ? AlignmentType.LEFT : pos.includes("kanan") ? AlignmentType.RIGHT : AlignmentType.CENTER;
  const folio = () => new Paragraph({ alignment: align, children: [PageNumber.CURRENT as unknown as TextRun] });

  const rawMembers = d.members?.length ? d.members : [{ nama: "[Nama Mahasiswa]", nim: "[NIM]" }];
  const members = rawMembers.map((a) => ({ nama: a.nama || "[Nama Mahasiswa]", nim: a.nim || "[NIM]" }));
  const tunggal = members.length === 1;
  const kami = tunggal ? "saya" : "kami";
  const Kami = tunggal ? "Saya" : "Kami";
  const penyusun = tunggal ? "Penulis" : "Penyusun";

  // cover pas 1 halaman: skrip menyesuaikan font/isian; di sini padding dinamis ringan
  const cover: (Paragraph | Table)[] = [
    C("MAKALAH", true, 14),
    C((d.title || "[Judul Makalah]").toUpperCase(), true, 14),
    C(`Disusun untuk Memenuhi Tugas Mata Kuliah ${d.course || "[Nama Mata Kuliah]"}`),
    C(`Dosen Pengampu: ${d.lecturer || "[Nama Dosen, Gelar]"}`),
  ];
  if (d.logoBuffer) {
    const kind = d.logoBuffer.subarray(0, 2).toString("hex") === "ffd8" ? "jpg" : "png";
    try {
      cover.push(new Paragraph({ alignment: AlignmentType.CENTER, children: [new ImageRun({ type: kind as "jpg", data: d.logoBuffer, transformation: { width: 140, height: 140 } })] }));
    } catch { cover.push(C("[LOGO KAMPUS]")); }
  } else {
    cover.push(C("[LOGO KAMPUS]"));
  }
  cover.push(C("Disusun oleh:", true));
  if (d.group || d.className) cover.push(C([d.group ? `Kelompok ${d.group}` : "", d.className ? `Kelas ${d.className}` : ""].filter(Boolean).join(" – ")));
  if (tunggal) {
    cover.push(C(members[0].nama, true), C(`NIM ${members[0].nim}`));
  } else {
    cover.push(new Table({
      alignment: AlignmentType.CENTER,
      rows: members.map((a) => new TableRow({ children: [
        new TableCell({ children: [P([R(a.nama, { bold: true })], { alignment: AlignmentType.CENTER })] }),
        new TableCell({ children: [P([R(`NIM ${a.nim}`)], { alignment: AlignmentType.CENTER })] }),
      ] })),
    }));
  }
  cover.push(
    C((d.program ? `Program Studi ${d.program.replace(/^program studi\s+/i, "")}` : "Program Studi [Nama Program Studi]").toUpperCase(), true),
    C((d.faculty ? (/^fakultas\b/i.test(d.faculty) ? d.faculty : `Fakultas ${d.faculty}`) : "Fakultas [Nama Fakultas]").toUpperCase(), true),
    C((d.campus_name || "Universitas [Nama Universitas]").toUpperCase(), true),
    C((d.city || "[Kota]").toUpperCase(), true),
    C(d.year || String(new Date().getFullYear()), true),
  );

  const byKey = (k: string) => d.sections.find((s) => s.section_key === k)?.content_markdown?.trim() ?? "";

  // depan: kata pengantar + daftar isi/daftar gambar/tabel/lampiran (field TOC otomatis)
  const front: Paragraph[] = [];
  front.push(H1("KATA PENGANTAR"));
  const univLine = `${d.program ? `Program Studi ${d.program.replace(/^program studi\s+/i, "")}` : "Program Studi [Nama Program Studi]"}, ${d.faculty ? (/^fakultas\b/i.test(d.faculty) ? d.faculty : `Fakultas ${d.faculty}`) : "Fakultas [Nama Fakultas]"}, ${d.campus_name || "Universitas [Nama Universitas]"}`;
  front.push(bodyP(`Puji syukur ${kami} panjatkan ke hadirat Tuhan Yang Maha Esa sehingga makalah berjudul \u201c${d.title || "[Judul Makalah]"}\u201d ini dapat diselesaikan. Makalah ini disusun untuk memenuhi tugas mata kuliah ${d.course || "[Nama Mata Kuliah]"} pada ${univLine}.`));
  front.push(bodyP(`Terima kasih kepada ${d.lecturer || "[Nama Dosen, Gelar]"} atas bimbingan, serta semua pihak yang membantu.`));
  front.push(bodyP(`${Kami} menyadari makalah ini masih jauh dari sempurna, kritik dan saran membangun sangat ${kami} harapkan. Semoga bermanfaat bagi pembaca.`));
  front.push(P([R(`${d.city || "[Kota]"}, ${d.year || new Date().getFullYear()}`)], { alignment: AlignmentType.RIGHT }));
  front.push(P([R(penyusun)], { alignment: AlignmentType.RIGHT }));
  // daftar isi/toC: heading1 agar masuk TOC, blok TOC diisi Word
  front.push(H1("DAFTAR ISI", true));
  front.push(new TableOfContents("Daftar Isi", { hyperlink: true, headingStyleRange: "1-3" }) as unknown as Paragraph);

  // isi
  const babs: DocxChapter[] = d.chapters.length ? d.chapters : [{ judul: "PEMBAHASAN", subbab: [] }];
  const pg = byKey("pengantar");
  const sections: Paragraph[] = [H1("BAB I PENDAHULUAN")];
  if (pg) sections.push(...mdBlocks(pg));
  else {
    sections.push(H2("1.1 Latar Belakang"));
    const isi = d.sections.find((s) => s.section_key === "bab1")?.content_markdown?.trim();
    if (isi) sections.push(...mdBlocks(isi));
    else sections.push(bodyP("[Latar belakang — ganti placeholder ini.]"));
    sections.push(H2("1.2 Rumusan Masalah"));
    sections.push(bodyP("Berdasarkan latar belakang di atas, rumusan masalah dalam makalah ini adalah sebagai berikut:"));
    sections.push(...[{ t: "[Rumusan masalah pertama?]" }, { t: "[Rumusan masalah kedua?]" }, { t: "[Rumusan masalah ketiga?]" }].map((x, i) => P([R(`${i + 1}. ${x.t}`)], { indent: { left: 720, hanging: 360 }, spacing: { line: 360, lineRule: LineRuleType.AUTO } })));
    sections.push(H2("1.3 Tujuan Penulisan"));
    sections.push(bodyP("Berdasarkan rumusan masalah di atas, tujuan penulisan makalah ini adalah sebagai berikut:"));
    sections.push(...[{ t: "Untuk mengetahui [tujuan pertama]." }, { t: "Untuk mengetahui [tujuan kedua]." }, { t: "Untuk mengetahui [tujuan ketiga]." }].map((x, i) => P([R(`${i + 1}. ${x.t}`)], { indent: { left: 720, hanging: 360 }, spacing: { line: 360, lineRule: LineRuleType.AUTO } })));
  }
  babs.forEach((b, bi) => {
    const no = bi + 2;
    const title = (stripNum(b.judul) || "PEMBAHASAN").toUpperCase();
    sections.push(H1(`BAB ${roman(no)} ${title}`, true));
    const subs = b.subbab.length ? b.subbab : [{ judul: "", sub: [] }, { judul: "", sub: [] }, { judul: "", sub: [] }, { judul: "", sub: [] }, { judul: "", sub: [] }];
    subs.forEach((s, si) => {
      sections.push(H2(`${no}.${si + 1} ${stripNum(s.judul) || "[Judul Subbab]"}`));
      sections.push(bodyP("[Tuliskan isi pembahasan di sini. Setiap pendapat/data dari sumber lain wajib disertai kutipan, misalnya (Nama Penulis, Tahun).]"));
      for (const [ti, t2] of s.sub.entries()) sections.push(H3(`${no}.${si + 1}.${ti + 1} ${stripNum(t2) || "[Judul Sub-Subbab]"}`), bodyP("[Isi sub-subbab — ganti placeholder ini.]"));
    });
  });
  const npen = babs.length + 2;
  sections.push(H1(`BAB ${roman(npen)} PENUTUP`, true));
  const b3 = d.sections.find((s) => s.section_key === "bab3")?.content_markdown?.trim();
  if (b3) sections.push(...mdBlocks(b3));
  else {
    sections.push(H2(`${npen}.1 Kesimpulan`), bodyP("[Kesimpulan — menjawab rumusan masalah, ganti placeholder ini.]"));
    sections.push(H2(`${npen}.2 Saran`), bodyP("[Saran — ganti placeholder ini.]"));
  }
  sections.push(H1("DAFTAR PUSTAKA", true));
  if (d.citations.length) {
    d.citations.forEach((c) => {
      const italicParts = c.formatted_text.split("*");
      const runs = italicParts.map((seg, i) => R(seg, { italic: i % 2 === 1 })).filter((r) => r);
      sections.push(P(runs, { spacing: { line: 360, lineRule: LineRuleType.AUTO }, indent: { left: 720, hanging: 720 } }));
    });
  } else {
    sections.push(bodyP("[Daftar pustaka APA 7 — tambah via Citation Manager.]"));
  }

  const doc = new Document({
    creator: members[0].nama,
    title: d.title,
    defaultTabStop: 720,
    styles: {
      default: {
        document: {
          run: { font: TNR, size: 24, color: "000000" },
          paragraph: { spacing: { line: 360, lineRule: LineRuleType.AUTO } },
        },
        heading1: { run: { font: TNR, size: 28, bold: true, color: "000000" } },
        heading2: { run: { font: TNR, size: 24, bold: true, color: "000000" } },
        heading3: { run: { font: TNR, size: 24, bold: true, italics: true, color: "000000" } },
      },
    },
    numbering: { config: [{ reference: "makalah-lists", levels: [{ level: 0, format: "decimal", text: "%1.", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] }] },
    features: { updateFields: true },
    sections: [
      { headers: { default: new Header({ children: [new Paragraph("")] }) }, footers: { default: new Footer({ children: [new Paragraph("")] }) }, properties: { page: { margin: margins } }, children: cover as Paragraph[] },
      { headers: { default: new Header({ children: top ? [folio()] : [new Paragraph("")] }) }, footers: { default: new Footer({ children: top ? [new Paragraph("")] : [folio()] }) }, properties: { type: SectionType.NEXT_PAGE, page: { margin: margins, pageNumbers: { start: 1, formatType: NumberFormat.LOWER_ROMAN } } }, children: front },
      { headers: { default: new Header({ children: top ? [folio()] : [new Paragraph("")] }) }, footers: { default: new Footer({ children: top ? [new Paragraph("")] : [folio()] }) }, properties: { type: SectionType.NEXT_PAGE, page: { margin: margins, pageNumbers: { start: 1, formatType: NumberFormat.DECIMAL } } }, children: sections },
    ],
  });
  return Buffer.from(await Packer.toBuffer(doc));
}
