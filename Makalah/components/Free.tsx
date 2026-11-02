import { Check, Gift } from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "./Reveal";
import { Button3D } from "./Button3D";

const includes = [
  "Semua template yang kamu pasang, tanpa biaya per dokumen",
  "Bantuan AI untuk menyunting dan menyusun argumen",
  "Pemeriksa struktur dan daftar pustaka",
  "Ekspor .docx yang bisa dibuka di Word",
];

export function Free() {
  return (
    <section
      id="gratis"
      className="scroll-mt-24 border-t border-ink-200 bg-sky/50 py-20 md:py-32"
    >
      <div className="container">
        <Reveal>
          <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div>
              <h2 className="max-w-[22ch] font-heading text-heading-lg leading-[1.15] text-navy md:text-[2.75rem]">
                Tidak ada versi percobaan.
              </h2>
              <p className="mt-5 max-w-[48ch] text-body-lg text-ink-600">
                Seluruh fitur terbuka untuk semua mahasiswa. Tidak ada kunci di
                balik dokumen yang sudah kamu tulis.
              </p>

              <div className="mt-8 flex flex-wrap items-end gap-x-8 gap-y-5">
                <div>
                  <p className="font-display text-[3.25rem] font-extrabold leading-none tracking-[-0.03em] text-navy">
                    Rp0
                  </p>
                  <p className="mt-2 text-body-sm text-ink-600">
                    per dokumen, per semester
                  </p>
                </div>
                <Button3D href="#template" size="lg">
                  Lihat contoh hasil
                </Button3D>
              </div>

              <p className="mt-6 max-w-[46ch] text-body-sm text-ink-500">
                Pendaftaran akun dibuka bertahap. Halaman ini memperkenalkan
                produknya lebih dulu.
              </p>
            </div>

            <ul className="border-t border-navy/15">
              {includes.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 border-b border-navy/15 py-4"
                >
                  <Check
                    size={16}
                    weight="bold"
                    className="mt-1 shrink-0 text-success-700"
                    aria-hidden="true"
                  />
                  <span className="text-body-md text-ink-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
