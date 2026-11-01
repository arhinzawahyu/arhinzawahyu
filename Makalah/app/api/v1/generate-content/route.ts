import { addCitation, bumpQuota, deleteCitation } from "@/lib/db";
import { userFromRequest } from "@/lib/auth";
import { formatAPA, formatIEEE, composeSkeleton, type CitationInput } from "@/lib/puebi";

export async function POST(req: Request) {
  const user = userFromRequest(req);
  if (!user) return Response.json({ error: "Belum masuk." }, { status: 401 });
  const body = (await req.json().catch(() => ({}))) as {
    mode?: "skeleton" | "citation";
    kind?: "bab1" | "bab2" | "bab3";
    judul?: string;
    topik?: string;
    makalahId?: string;
    citation?: CitationInput;
    style?: "apa" | "ieee";
  };
  if (user.plan === "free" && user.quota_used >= 20) {
    return Response.json({ error: "Kuota generate bulan ini habis. Naikkan paket untuk lanjut." }, { status: 429 });
  }

  if (body.mode === "citation") {
    if (!body.makalahId || !body.citation) {
      return Response.json({ error: "Data sitasi belum lengkap." }, { status: 400 });
    }
    const text = body.style === "ieee" ? formatIEEE(body.citation) : formatAPA(body.citation);
    const citation = addCitation(body.makalahId, user.id, body.citation.kind, text);
    if (!citation) return Response.json({ error: "Makalah tidak ditemukan." }, { status: 404 });
    bumpQuota(user.id);
    return Response.json({ citation });
  }

  const kind = body.kind ?? "bab1";
  const content = composeSkeleton(body.judul ?? "", body.topik ?? "", kind);
  bumpQuota(user.id);
  return Response.json({ content, remaining: Math.max(0, 20 - (user.quota_used + 1)) });
}

export async function DELETE(req: Request) {
  const user = userFromRequest(req);
  if (!user) return Response.json({ error: "Belum masuk." }, { status: 401 });
  const id = new URL(req.url).searchParams.get("id") ?? "";
  return deleteCitation(id, user.id)
    ? Response.json({ ok: true })
    : Response.json({ error: "Tidak ditemukan." }, { status: 404 });
}

export const dynamic = "force-dynamic";
