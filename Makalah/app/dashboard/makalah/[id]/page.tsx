import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { readSession } from "@/lib/auth";
import { getMakalah } from "@/lib/db";
import { Builder } from "@/components/dashboard/builder";

export const dynamic = "force-dynamic";

export default async function BuilderPage({ params }: { params: Promise<{ id: string }> }) {
  const jar = await cookies();
  const uid = readSession(jar.get("mk_session")?.value);
  if (!uid) redirect("/masuk");
  const { id } = await params;
  const makalah = getMakalah(id, uid);
  if (!makalah) redirect("/dashboard");
  return <Builder initial={makalah} />;
}
