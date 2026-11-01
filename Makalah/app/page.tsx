import { readSession } from "@/lib/auth";
import { Nav } from "@/components/landing/nav";
import { Hero } from "@/components/landing/hero";
import { Scrolly } from "@/components/landing/scrolly";
import { Format } from "@/components/landing/format";
import { Pricing } from "@/components/landing/pricing";
import { Footer } from "@/components/landing/footer";
import { cookies } from "next/headers";

export default async function Home() {
  const jar = await cookies();
  const signedIn = Boolean(readSession(jar.get("mk_session")?.value));
  return (
    <div className="lp">
      <Nav signedIn={signedIn} />
      <main id="isi">
        <Hero />
        <Scrolly />
        <Format />
        <Pricing />
      </main>
      <Footer />
    </div>
  );
}
