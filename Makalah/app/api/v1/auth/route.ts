import { createUser, getUserByEmail, getUserById } from "@/lib/db";
import {
  hashPassword,
  sessionCookie,
  signSession,
  tokenFromRequest,
  readSession,
  verifyPassword,
  COOKIE,
} from "@/lib/auth";

const bad = (message: string, status = 400) => Response.json({ error: message }, { status });

export async function GET(req: Request) {
  const uid = readSession(tokenFromRequest(req));
  const user = uid ? getUserById(uid) : undefined;
  return user
    ? Response.json({ user })
    : Response.json({ error: "Belum masuk." }, { status: 401 });
}

export async function POST(req: Request) {
  const body = (await req.json().catch(() => ({}))) as {
    action?: string;
    name?: string;
    email?: string;
    password?: string;
  };
  const action = body.action ?? "login";

  if (action === "logout") {
    return Response.json({ ok: true }, { headers: { "set-cookie": sessionCookie("", true) } });
  }

  const email = (body.email ?? "").trim().toLowerCase();
  const password = body.password ?? "";
  if (!/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(email)) return bad("Alamat email belum benar.");
  if (password.length < 8) return bad("Kata sandi minimal 8 karakter.");

  if (action === "register") {
    const name = (body.name ?? "").trim();
    if (name.length < 2) return bad("Nama minimal 2 karakter.");
    if (getUserByEmail(email)) return bad("Email ini sudah terdaftar. Coba masuk.", 409);
    const user = createUser(name, email, hashPassword(password));
    return Response.json(
      { user: { id: user.id, name: user.name, email: user.email, plan: user.plan, quota_used: user.quota_used } },
      { headers: { "set-cookie": sessionCookie(signSession(user.id)) } },
    );
  }

  const existing = getUserByEmail(email);
  if (!existing || !verifyPassword(password, existing.password_hash)) {
    return bad("Email atau kata sandi tidak cocok.", 401);
  }
  const { password_hash: _ignored, ...user } = existing;
  return Response.json(
    { user },
    { headers: { "set-cookie": sessionCookie(signSession(user.id)) } },
  );
}

export const dynamic = "force-dynamic";
export { COOKIE };
