import { visiMisi } from "@/data/forkomContent";

export function AboutVisiMisi() {
  return (
    <section
      id="visi-misi"
      aria-labelledby="judul-visi-misi"
      className="border-b border-hairline bg-canvas py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1180px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <h1
              id="judul-visi-misi"
              className="font-display text-[clamp(2rem,4.2vw,3.25rem)] font-extrabold leading-[1.12] tracking-[-0.025em] text-ink"
            >
              Tempat mahasiswa Informatika berlatih riset, menulis, dan mengorganisir diri
            </h1>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[17px] leading-[1.7] text-ink-soft">
              FORKOM Informatika melayani mahasiswa yang ingin memahami metodologi
              riset, menerbitkan karya ilmiah, dan menyalurkan aspirasi
              kemahasiswaan melalui lima divisi kerja.
            </p>
          </div>
        </div>

        <div className="mt-16 border-t border-hairline pt-10">
          <p className="text-[12px] font-medium text-ink-soft">Visi</p>
          <p className="mt-4 max-w-[54ch] font-display text-[22px] font-semibold leading-[1.5] tracking-[-0.01em] text-ink sm:text-[26px]">
            {visiMisi.visi}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-3">
            <h2 className="font-display text-[20px] font-bold tracking-[-0.01em] text-ink">
              Misi
            </h2>
            <p className="mt-3 text-[14.5px] leading-[1.65] text-ink-soft">
              Empat arah kerja yang dijalankan bersama tiap divisi pada periode 2026.
            </p>
          </div>

          <ol className="lg:col-span-9">
            {visiMisi.misi.map((item, index) => (
              <li key={item} className="border-b border-hairline first:border-t">
                <div className="grid grid-cols-[auto_1fr] items-start gap-5 py-6">
                  <span className="font-mono text-[13px] tabular-nums text-violet">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="max-w-[62ch] text-[16px] leading-[1.7] text-ink">{item}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-12 rounded-[16px] border border-hairline bg-card p-6 sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <p className="font-display text-[18px] font-bold tracking-[-0.01em] text-ink">
              Divisi Riset dan Keilmuan
            </p>
            <p className="font-mono text-[11px] text-violet">RDK</p>
          </div>
          <p className="mt-3 max-w-[62ch] text-[15.5px] leading-[1.7] text-ink-soft">
            {visiMisi.mandatRdk}
          </p>
        </div>
      </div>
    </section>
  );
}
