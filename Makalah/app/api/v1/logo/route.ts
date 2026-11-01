import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { userFromRequest } from "@/lib/auth";

export async function POST(req: Request) {
  const user = userFromRequest(req);
  if (!user) return Response.json({ error: "Belum masuk." }, { status: 401 });
  const form = await req.formData().catch(() => null);
  const file = form?.get("logo");
  if (!(file instanceof File)) return Response.json({ error: "Tidak ada berkas." }, { status: 400 });
  if (!/^image\/(png|jpe?g)$/i.test(file.type)) {
    return Response.json({ error: "Logo harus PNG atau JPG." }, { status: 400 });
  }
  if (file.size > 5 * 1024 * 1024) {
    return Response.json({ error: "Ukuran maksimal 5 MB." }, { status: 400 });
  }
  const ext = file.type.includes("png") ? "png" : "jpg";
  const dir = path.join(process.cwd(), "data", "uploads");
  await mkdir(dir, { recursive: true });
  const name = `logo_${user.id}_${Date.now()}.${ext}`;
  const full = path.join(dir, name);
  await writeFile(full, Buffer.from(await file.arrayBuffer()));
  return Response.json({ logo_path: full });
}

export const dynamic = "force-dynamic";
