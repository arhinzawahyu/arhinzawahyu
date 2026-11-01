import { DatabaseSync } from "node:sqlite";
import { mkdirSync } from "node:fs";
import path from "node:path";

const dir = process.env.DATA_DIR ?? path.join(process.cwd(), "data");
mkdirSync(dir, { recursive: true });

const globalForDb = globalThis as unknown as { __db?: DatabaseSync };

function openDb(): DatabaseSync {
  if (!globalForDb.__db) {
    const fresh = new DatabaseSync(path.join(dir, "makalahin.db"));
    fresh.exec(`PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON;`);
    fresh.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      plan TEXT NOT NULL DEFAULT 'free',
      quota_used INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS makalah (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      title TEXT NOT NULL,
      campus_name TEXT NOT NULL DEFAULT '',
      author_name TEXT NOT NULL DEFAULT '',
      nim TEXT NOT NULL DEFAULT '',
      program TEXT NOT NULL DEFAULT '',
      city TEXT NOT NULL DEFAULT '',
      year TEXT NOT NULL DEFAULT '',
      status TEXT NOT NULL DEFAULT 'draft',
      step INTEGER NOT NULL DEFAULT 1,
      faculty TEXT NOT NULL DEFAULT '',
      course TEXT NOT NULL DEFAULT '',
      lecturer TEXT NOT NULL DEFAULT '',
      group_name TEXT NOT NULL DEFAULT '',
      class_name TEXT NOT NULL DEFAULT '',
      members TEXT NOT NULL DEFAULT '',
      margin TEXT NOT NULL DEFAULT '4-4-3-3',
      page_number_pos TEXT NOT NULL DEFAULT 'tengah_bawah',
      logo_path TEXT NOT NULL DEFAULT '',
      chapters TEXT NOT NULL DEFAULT '[]',
      updated_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS sections (
      id TEXT PRIMARY KEY,
      makalah_id TEXT NOT NULL REFERENCES makalah(id) ON DELETE CASCADE,
      section_key TEXT NOT NULL DEFAULT '',
      section_title TEXT NOT NULL,
      content_markdown TEXT NOT NULL DEFAULT '',
      order_index INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS citations (
      id TEXT PRIMARY KEY,
      makalah_id TEXT NOT NULL REFERENCES makalah(id) ON DELETE CASCADE,
      source_type TEXT NOT NULL,
      formatted_text TEXT NOT NULL,
      order_index INTEGER NOT NULL
    );
  `);
    for (const [col, def] of [
      ["faculty", "TEXT NOT NULL DEFAULT ''"],
      ["course", "TEXT NOT NULL DEFAULT ''"],
      ["lecturer", "TEXT NOT NULL DEFAULT ''"],
      ["group_name", "TEXT NOT NULL DEFAULT ''"],
      ["class_name", "TEXT NOT NULL DEFAULT ''"],
      ["members", "TEXT NOT NULL DEFAULT ''"],
      ["margin", "TEXT NOT NULL DEFAULT '4-4-3-3'"],
      ["page_number_pos", "TEXT NOT NULL DEFAULT 'tengah_bawah'"],
      ["logo_path", "TEXT NOT NULL DEFAULT ''"],
      ["chapters", "TEXT NOT NULL DEFAULT '[]'"],
    ] as const) {
      try {
        fresh.exec(`ALTER TABLE makalah ADD COLUMN ${col} ${def}`);
      } catch {
        // ponytail: kolom sudah ada, lewati
      }
    }
    globalForDb.__db = fresh;
  }
  return globalForDb.__db;
}

const dbProxy = new Proxy({} as DatabaseSync, {
  get: (_t, p) => {
    const v = (openDb() as unknown as Record<string | symbol, unknown>)[p];
    return typeof v === "function" ? (v as (...a: unknown[]) => unknown).bind(openDb()) : v;
  },
});
const db = dbProxy;

export type User = {
  id: string;
  name: string;
  email: string;
  plan: string;
  quota_used: number;
  created_at: string;
};

export type Section = {
  id: string;
  makalah_id: string;
  section_key: string;
  section_title: string;
  content_markdown: string;
  order_index: number;
};

export type Citation = {
  id: string;
  makalah_id: string;
  source_type: string;
  formatted_text: string;
  order_index: number;
};

export type Makalah = {
  id: string;
  user_id: string;
  title: string;
  campus_name: string;
  author_name: string;
  nim: string;
  program: string;
  city: string;
  year: string;
  status: string;
  step: number;
  members: string;
  group_name: string;
  class_name: string;
  faculty: string;
  course: string;
  lecturer: string;
  margin: string;
  page_number_pos: string;
  logo_path: string;
  chapters: string;
  updated_at: string;
};

const now = () => new Date().toISOString();
const uid = (prefix: string) => `${prefix}_${crypto.randomUUID().replace(/-/g, "").slice(0, 16)}`;

export const SECTIONS = [
  ["cover", "Cover"],
  ["pengantar", "Kata Pengantar"],
  ["bab1", "BAB I Pendahuluan"],
  ["bab2", "BAB II Pembahasan"],
  ["bab3", "BAB III Penutup"],
  ["penutup", "Kata Penutup"],
  ["pustaka", "Daftar Pustaka"],
] as const;

export function createUser(name: string, email: string, password_hash: string) {
  const id = uid("usr");
  db.prepare(
    `INSERT INTO users (id, name, email, password_hash, created_at) VALUES (?, ?, ?, ?, ?)`,
  ).run(id, name, email.toLowerCase(), password_hash, now());
  return getUserByEmail(email)!;
}

export function getUserByEmail(email: string) {
  const row = db
    .prepare(`SELECT id, name, email, plan, quota_used, created_at, password_hash FROM users WHERE email = ?`)
    .get(email.toLowerCase()) as (User & { password_hash: string }) | undefined;
  return row && { ...row };
}

export function getUserById(id: string) {
  const row = db
    .prepare(`SELECT id, name, email, plan, quota_used, created_at FROM users WHERE id = ?`)
    .get(id) as User | undefined;
  return row && { ...row };
}

export function bumpQuota(userId: string) {
  db.prepare(`UPDATE users SET quota_used = quota_used + 1 WHERE id = ?`).run(userId);
}

export function createMakalah(userId: string, title: string) {
  const id = uid("mkl");
  db.prepare(
    `INSERT INTO makalah (id, user_id, title, updated_at) VALUES (?, ?, ?, ?)`,
  ).run(id, userId, title, now());
  const insert = db.prepare(
    `INSERT INTO sections (id, makalah_id, section_key, section_title, content_markdown, order_index) VALUES (?, ?, ?, ?, '', ?)`,
  );
  SECTIONS.forEach(([key, label], i) => insert.run(uid("sec"), id, key, label, i));
  return getMakalah(id, userId)!;
}

export function listMakalah(userId: string) {
  const rows = db
    .prepare(
      `SELECT m.*, (SELECT COUNT(*) FROM sections s WHERE s.makalah_id = m.id AND s.content_markdown <> '') AS filled,
              (SELECT COUNT(*) FROM citations c WHERE c.makalah_id = m.id) AS citations
       FROM makalah m WHERE m.user_id = ? ORDER BY m.updated_at DESC`,
    )
    .all(userId) as (Makalah & { filled: number; citations: number })[];
  return rows.map((r) => ({ ...r }));
}

export function getMakalah(id: string, userId: string) {
  const row = db.prepare(`SELECT * FROM makalah WHERE id = ? AND user_id = ?`).get(id, userId) as
    | Makalah
    | undefined;
  if (!row) return undefined;
  const sections = (
    db.prepare(`SELECT * FROM sections WHERE makalah_id = ? ORDER BY order_index`).all(id) as Section[]
  ).map((s) => ({ ...s }));
  const citations = (
    db.prepare(`SELECT * FROM citations WHERE makalah_id = ? ORDER BY order_index`).all(id) as Citation[]
  ).map((c) => ({ ...c }));
  return { ...row, sections, citations };
}

export function updateMakalah(
  id: string,
  userId: string,
  patch: Partial<Omit<Makalah, "id" | "user_id" | "updated_at">> & {
    sections?: { section_key: string; content_markdown: string }[];
  },
) {
  const owned = db.prepare(`SELECT id FROM makalah WHERE id = ? AND user_id = ?`).get(id, userId);
  if (!owned) return undefined;
  const fields = [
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
  ] as const;
  const sets = fields.filter((f) => patch[f] !== undefined);
  if (sets.length) {
    db.prepare(
      `UPDATE makalah SET ${sets.map((f) => `${f} = ?`).join(", ")}, updated_at = ? WHERE id = ?`,
    ).run(...sets.map((f) => patch[f] as string | number), now(), id);
  } else {
    db.prepare(`UPDATE makalah SET updated_at = ? WHERE id = ?`).run(now(), id);
  }
  if (patch.sections) {
    const upd = db.prepare(
      `UPDATE sections SET content_markdown = ? WHERE makalah_id = ? AND section_key = ?`,
    );
    patch.sections.forEach((s) => upd.run(s.content_markdown, id, s.section_key));
  }
  return getMakalah(id, userId);
}

export function deleteMakalah(id: string, userId: string) {
  const res = db.prepare(`DELETE FROM makalah WHERE id = ? AND user_id = ?`).run(id, userId);
  return res.changes > 0;
}

export function addCitation(makalahId: string, userId: string, sourceType: string, text: string) {
  const owned = db.prepare(`SELECT id FROM makalah WHERE id = ? AND user_id = ?`).get(makalahId, userId);
  if (!owned) return undefined;
  const max = db
    .prepare(`SELECT COALESCE(MAX(order_index), -1) AS m FROM citations WHERE makalah_id = ?`)
    .get(makalahId) as { m: number };
  const id = uid("cit");
  db.prepare(
    `INSERT INTO citations (id, makalah_id, source_type, formatted_text, order_index) VALUES (?, ?, ?, ?, ?)`,
  ).run(id, makalahId, sourceType, text, max.m + 1);
  return { ...(db.prepare(`SELECT * FROM citations WHERE id = ?`).get(id) as Citation) };
}

export function deleteCitation(id: string, userId: string) {
  const res = db
    .prepare(
      `DELETE FROM citations WHERE id = ? AND makalah_id IN (SELECT id FROM makalah WHERE user_id = ?)`,
    )
    .run(id, userId);
  return res.changes > 0;
}

/** Which section keys and whether citations exist, per makalah, in one pass. */
export function progressMap(userId: string) {
  const rows = db
    .prepare(
      `SELECT s.makalah_id AS id, s.section_key AS key FROM sections s
       JOIN makalah m ON m.id = s.makalah_id
       WHERE m.user_id = ? AND TRIM(s.content_markdown) <> ''`,
    )
    .all(userId) as { id: string; key: string }[];
  const cites = db
    .prepare(
      `SELECT c.makalah_id AS id, COUNT(*) AS n FROM citations c
       JOIN makalah m ON m.id = c.makalah_id WHERE m.user_id = ? GROUP BY c.makalah_id`,
    )
    .all(userId) as { id: string; n: number }[];
  const out: Record<string, string[]> = {};
  rows.forEach((r) => (out[r.id] ??= []).push(r.key));
  cites.forEach((c) => out[c.id] ? out[c.id].push("pustaka") : (out[c.id] = ["pustaka"]));
  return out;
}

/** 7 segments the dashboard renders: cover, pengantar, bab1..3, pustaka. */
export function progressOf(sections: Section[], citationCount: number) {
  return SECTIONS.map(([key, label]) => {
    const filled =
      key === "pustaka"
        ? citationCount > 0
        : Boolean(sections.find((s) => s.section_key === key)?.content_markdown?.trim());
    return { key, label, filled };
  });
}
