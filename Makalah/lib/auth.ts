import { randomBytes, scryptSync, timingSafeEqual, createHmac } from "node:crypto";
import { getUserById, type User } from "./db";

const SECRET = process.env.MAKALAHIN_SECRET ?? "makalahin-dev-secret-change-me";
export const COOKIE = "mk_session";
const MAX_AGE = 60 * 60 * 24 * 7;

export function hashPassword(password: string) {
  const salt = randomBytes(16).toString("hex");
  return `${salt}:${scryptSync(password, salt, 64).toString("hex")}`;
}

export function verifyPassword(password: string, stored: string) {
  const [salt, hash] = stored.split(":");
  if (!salt || !hash) return false;
  const a = Buffer.from(hash, "hex");
  const b = scryptSync(password, salt, 64);
  return a.length === b.length && timingSafeEqual(a, b);
}

const b64 = (input: Buffer | string) =>
  Buffer.from(input).toString("base64url");

export function signSession(userId: string) {
  const payload = b64(JSON.stringify({ uid: userId, exp: Date.now() + MAX_AGE * 1000 }));
  const head = b64(JSON.stringify({ alg: "HS256", typ: "JWT" }));
  const sig = createHmac("sha256", SECRET).update(`${head}.${payload}`).digest("base64url");
  return `${head}.${payload}.${sig}`;
}

export function readSession(token: string | undefined): string | null {
  if (!token) return null;
  const [head, payload, sig] = token.split(".");
  if (!head || !payload || !sig) return null;
  const expected = createHmac("sha256", SECRET).update(`${head}.${payload}`).digest("base64url");
  if (expected !== sig) return null;
  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString()) as {
      uid: string;
      exp: number;
    };
    return data.exp > Date.now() ? data.uid : null;
  } catch {
    return null;
  }
}

export function tokenFromRequest(req: Request) {
  const cookie = req.headers.get("cookie") ?? "";
  const hit = cookie.split(/;\s*/).find((c) => c.startsWith(`${COOKIE}=`));
  return hit?.slice(COOKIE.length + 1);
}

export function userFromRequest(req: Request): User | undefined {
  const uid = readSession(tokenFromRequest(req));
  return uid ? getUserById(uid) : undefined;
}

export function sessionCookie(token: string, clear = false) {
  const base = `${COOKIE}=${clear ? "" : token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${
    clear ? 0 : MAX_AGE
  }`;
  return process.env.NODE_ENV === "production" ? `${base}; Secure` : base;
}
