import { readFile } from "node:fs/promises";
import { getMakalah } from "@/lib/db";
import { userFromRequest } from "@/lib/auth";
import { parseChaptersJson, renderDocx, type DocxChapter, type DocxMargin, type DocxMember } from "@/lib/docx";

const parseMargin = (s: string): DocxMargin => {
  const nums = s.split(/[-,;\s]+/).map((x) => parseFloat(x.replace(",", "."))).filter((n) => Number.isFinite(n));
  if (nums.length === 4 && nums.every((n) => n >= 1 && n <= 6)) {
    const [kiri, atas, kanan, bawah] = nums as [number, number, number, number];
    return { kiri, atas, kanan, bawah };
  }
  return { kiri: 4, atas: 4, kanan: 3, bawah: 3 };
};

const parseMembers = (raw: string, fallbackName: string, fallbackNim: string): DocxMember[] => {
  const lines = raw.split("\n").map((l) => l.trim()).filter(Boolean);
  const out: DocxMember[] = [];
  for (const ln of lines.slice(0, 12)) {
    const m = ln.split(/[-–—:,;|]/);
    if (m.length >= 2) {
      const nim = (m.pop() ?? "").trim();
      const nama = m.join(" ").replace(/\s+/g, " ").trim().replace(/\b\w/g, (c) => c.toUpperCase());
      out.push({ nama: nama || "[Nama Mahasiswa]", nim: nim || "" });
    } else {
      out.push({ nama: ln.replace(/\s+/g, " ").trim().replace(/\b\w/g, (c) => c.toUpperCase()), nim: "" });
    }
  }
  return out.length ? out : [{ nama: fallbackName || "[Nama Mahasiswa]", nim: fallbackNim || "[NIM]" }];
};

const chaptersOf = (m: { chapters?: string; sections: { section_key: string; content_markdown: string }[] }): DocxChapter[] => {
  const parsed = parseChaptersJson(m.chapters ?? "[]");
  if (parsed.length) return parsed;
  // fallback dari section bab2/bab tambahan
  const extra = m.sections.filter((s) => s.section_key.startsWith("bab") && s.section_key !== "bab1" && s.section_key !== "bab3");
  if (extra.length) {
    return extra.map((s) => {
      const blocks = s.content_markdown.split(/\n{2,}/).map((b) => b.trim()).filter(Boolean);
      const subs = blocks.filter((b) => /^#{2,3}\s+/.test(b)).map((b) => b.replace(/^#{2,3}\s+/, ""));
      return { judul: "", subbab: (subs.length ? subs : ["", "", "", "", ""]).slice(0, 20).map((j) => ({ judul: j, sub: [] })) };
    });
  }
  return [{ judul: "PEMBAHASAN", subbab: ["", "", "", "", ""].map((j) => ({ judul: j, sub: [] })) }];
};

export async function GET(req: Request) {
  const user = userFromRequest(req);
  if (!user) return Response.json({ error: "Belum masuk." }, { status: 401 });
  const id = new URL(req.url).searchParams.get("id") ?? "";
  const m = getMakalah(id, user.id);
  if (!m) return Response.json({ error: "Tidak ditemukan." }, { status: 404 });

  let logoBuffer: Buffer | undefined;
  if (m.logo_path) {
    try {
      logoBuffer = await readFile(m.logo_path);
    } catch {
      logoBuffer = undefined;
    }
  }

  const buf = await renderDocx({
    title: m.title,
    campus_name: m.campus_name,
    faculty: m.faculty,
    program: m.program,
    course: m.course,
    lecturer: m.lecturer,
    members: parseMembers(m.members, m.author_name, m.nim),
    group: m.group_name,
    className: m.class_name,
    city: m.city,
    year: m.year,
    margin: parseMargin(m.margin || "4-4-3-3"),
    posisiNomor: m.page_number_pos || "tengah_bawah",
    logoBuffer,
    chapters: chaptersOf(m),
    sections: m.sections,
    citations: m.citations,
  });
  const name = (m.title || "makalah").replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "").toLowerCase();
  return new Response(buf as unknown as BodyInit, {
    headers: {
      "content-type": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "content-disposition": `attachment; filename="${name || "makalah"}.docx"`,
      "cache-control": "no-store",
    },
  });
}

export const dynamic = "force-dynamic";
export const runtime = "nodejs";
