import { getMakalah } from "@/lib/db";
import { userFromRequest } from "@/lib/auth";
import { renderPdf } from "@/lib/pdf";

export async function GET(req: Request) {
  const user = userFromRequest(req);
  if (!user) return Response.json({ error: "Belum masuk." }, { status: 401 });
  const id = new URL(req.url).searchParams.get("id") ?? "";
  const makalah = getMakalah(id, user.id);
  if (!makalah) return Response.json({ error: "Tidak ditemukan." }, { status: 404 });

  const bytes = await renderPdf(makalah);
  const name = makalah.title.replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "").toLowerCase();
  return new Response(bytes as unknown as BodyInit, {
    headers: {
      "content-type": "application/pdf",
      "content-disposition": `attachment; filename="${name || "makalah"}.pdf"`,
      "cache-control": "no-store",
    },
  });
}

export const dynamic = "force-dynamic";
export const runtime = "nodejs";
