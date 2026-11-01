import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { readSession } from "@/lib/auth";
import { AuthForm } from "@/components/auth";
import { Mark } from "@/components/landing/nav";

export const dynamic = "force-dynamic";

export default async function MasukPage() {
  const jar = await cookies();
  if (readSession(jar.get("mk_session")?.value)) redirect("/dashboard");

  return (
    <main className="desk grid min-h-screen place-items-center px-4 py-10">
      <div className="w-full max-w-[440px]">
        <Link href="/" className="mb-6 flex items-center justify-center gap-2.5">
          <Mark size={26} />
          <span className="text-[1.1rem] font-extrabold tracking-[-0.03em]">Makalahin</span>
        </Link>
        <div className="panel rounded-2xl p-6 sm:p-7">
          <h1 className="text-[1.55rem] font-extrabold leading-tight tracking-[-0.025em]">
            Masuk ke meja kerja
          </h1>
          <p className="mt-1.5 mb-5 text-[0.9rem] text-ink-soft">
            Makalah, bab, dan sitasi tersimpan per akun.
          </p>
          <AuthForm />
        </div>
        <p className="meta mt-4 text-center">
          <Link href="/" className="hover:text-ink">
            kembali ke beranda
          </Link>
        </p>
      </div>
    </main>
  );
}
