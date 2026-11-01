import { deleteMakalah, getMakalah, updateMakalah } from "@/lib/db";
import { userFromRequest } from "@/lib/auth";

type Ctx = { params: Promise<{ id: string }> };

export async function GET(req: Request, { params }: Ctx) {
  const user = userFromRequest(req);
  if (!user) return Response.json({ error: "Belum masuk." }, { status: 401 });
  const { id } = await params;
  const makalah = getMakalah(id, user.id);
  return makalah ? Response.json({ makalah }) : Response.json({ error: "Tidak ditemukan." }, { status: 404 });
}

export async function PATCH(req: Request, { params }: Ctx) {
  const user = userFromRequest(req);
  if (!user) return Response.json({ error: "Belum masuk." }, { status: 401 });
  const { id } = await params;
  const patch = (await req.json().catch(() => ({}))) as Record<string, unknown>;
  const allowed = [
    "title",
    "campus_name",
    "author_name",
    "nim",
    "program",
    "city",
    "year",
    "status",
    "step",
    "faculty",
    "course",
    "lecturer",
    "group_name",
    "class_name",
    "members",
    "margin",
    "page_number_pos",
    "logo_path",
    "chapters",
    "sections",
  ];
  const clean = Object.fromEntries(Object.entries(patch).filter(([k]) => allowed.includes(k)));
  const makalah = updateMakalah(id, user.id, clean);
  return makalah ? Response.json({ makalah }) : Response.json({ error: "Tidak ditemukan." }, { status: 404 });
}

export async function DELETE(req: Request, { params }: Ctx) {
  const user = userFromRequest(req);
  if (!user) return Response.json({ error: "Belum masuk." }, { status: 401 });
  const { id } = await params;
  return deleteMakalah(id, user.id)
    ? Response.json({ ok: true })
    : Response.json({ error: "Tidak ditemukan." }, { status: 404 });
}

export const dynamic = "force-dynamic";
export const runtime = "nodejs";
