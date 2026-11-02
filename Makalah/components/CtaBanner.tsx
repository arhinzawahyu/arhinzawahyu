import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "./Reveal";
import { Button3D } from "./Button3D";

export function CtaBanner() {
  return (
    <section className="seam py-20 md:py-32">
      <div className="container">
        <Reveal tilt className="relative overflow-hidden rounded-2xl bg-navy px-6 py-12 md:px-12 md:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-50"
          >
            <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full border border-accent-300/25" />
            <div className="absolute -right-12 -top-12 h-52 w-52 rounded-full border border-accent-300/25" />
          </div>

          <div className="relative grid gap-8 md:grid-cols-[1.2fr_0.8fr] md:items-end">
            <div>
              <h2 className="max-w-[20ch] font-heading text-heading-lg font-bold text-white md:text-heading-xl">
                Mulai dari template kampusmu.
              </h2>
              <p className="mt-4 max-w-[52ch] text-body-lg text-white/90">
                Unggah pedoman yang sudah kamu punya. Sisanya dikerjakan
                Makalahin, dan kamu tetap memegang kendali atas isinya.
              </p>
            </div>
            <div className="flex flex-col items-start gap-3 md:items-end">
              <Button3D href="#template" variant="light" size="lg">
                Lihat contoh hasil
                <ArrowUpRight size={18} weight="bold" aria-hidden="true" />
              </Button3D>
              <p className="text-body-sm text-white/80">
                Gratis penuh, tanpa kartu kredit.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
