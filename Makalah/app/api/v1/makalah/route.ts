import { createMakalah, listMakalah } from "@/lib/db";
import { userFromRequest } from "@/lib/auth";

export async function GET(req: Request) {
  const user = userFromRequest(req);
  if (!user) return Response.json({ error: "Belum masuk." }, { status: 401 });
  return Response.json({ makalah: listMakalah(user.id) });
}

export async function POST(req: Request) {
  const user = userFromRequest(req);
  if (!user) return Response.json({ error: "Belum masuk." }, { status: 401 });
  const body = (await req.json().catch(() => ({}))) as { title?: string };
  const title = (body.title ?? "").trim();
  if (title.length < 4) {
    return Response.json({ error: "Judul minimal 4 karakter." }, { status: 400 });
  }
  return Response.json({ makalah: createMakalah(user.id, title) }, { status: 201 });
}

export const dynamic = "force-dynamic";
