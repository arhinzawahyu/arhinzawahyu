import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { readSession } from "@/lib/auth";
import { getUserById, listMakalah, progressMap, SECTIONS } from "@/lib/db";
import { Workspace } from "@/components/dashboard/workspace";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const jar = await cookies();
  const uid = readSession(jar.get("mk_session")?.value);
  if (!uid) redirect("/masuk");
  const user = getUserById(uid);
  if (!user) redirect("/masuk");

  const map = progressMap(uid);
  const items = listMakalah(uid).map((m) => ({
    id: m.id,
    title: m.title,
    campus: m.campus_name,
    updated_at: m.updated_at,
    citations: m.citations,
    segments: SECTIONS.map(([key, label]) => ({
      key,
      label,
      filled: (map[m.id] ?? []).includes(key),
    })),
  }));

  return (
    <Workspace
      user={{ name: user.name, email: user.email, plan: user.plan, quota_used: user.quota_used }}
      items={items}
    />
  );
}
