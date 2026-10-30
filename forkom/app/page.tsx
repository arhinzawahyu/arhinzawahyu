import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSlider from '@/components/HeroSlider';
import Stats from '@/components/Stats';
import RevealText from '@/components/RevealText';
import BentoGrid from '@/components/BentoGrid';
import Structure from '@/components/Structure';
import Agenda from '@/components/Agenda';
import AspirationForm from '@/components/AspirationForm';
import JoinForm from '@/components/JoinForm';
import { IconArrow } from '@/components/Icons';
import { missionLines, stats, visionLines } from '@/lib/content';
import { getContent } from '@/lib/supabase';

export const revalidate = 3600;

const postDateFormat = new Intl.DateTimeFormat('id-ID', { day: '2-digit', month: 'long', year: 'numeric' });

export default async function Home() {
  const { divisions, programs, events, posts } = await getContent();

  return (
    <>
      <Header />

      <main id="konten">
        {/* 1 · HERO */}
        <section id="atas" className="relative isolate overflow-hidden bg-white pb-10 pt-28 md:pb-14 md:pt-32">
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
            <div className="pattern-hex absolute inset-0 opacity-25" />
            <div className="orb left-[4%] top-[-6rem] h-64 w-64 bg-primary md:h-80 md:w-80" />
            <div className="orb right-[2%] top-[6rem] h-56 w-56 bg-accent md:h-72 md:w-72" style={{ animationDelay: '-9s' }} />
          </div>

          <h1 className="sr-only">Forkom Informatika</h1>

          <div className="shell">
            <HeroSlider programs={programs} />

            <div className="mt-10 md:mt-14">
              <Stats items={stats} />
            </div>
          </div>
        </section>

        {/* MARQUEE */}
        <div className="marquee relative mt-10 overflow-hidden border-y border-line bg-white py-4 md:mt-14" aria-hidden>
          <div className="marquee-track">
            {[0, 1].map((copy) => (
              <ul key={copy} className="flex shrink-0 items-center gap-10 pr-10">
                {divisions.map((d) => (
                  <li key={d.slug} className="flex items-center gap-10 whitespace-nowrap">
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-muted">{d.name}</span>
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>

        {/* 2 · VISI & MISI */}
        <section id="visi" className="bg-white">
          <RevealText label="Visi" lines={visionLines} />
          <RevealText label="Misi" lines={missionLines} distance={1.4} />
        </section>

        {/* 3 · DIVISI */}
        <section id="divisi" className="bg-[#F7FAFE] py-20 md:py-28">
          <div className="shell">
            <div className="mb-10 flex flex-col gap-4 md:mb-14 md:flex-row md:items-end md:justify-between">
              <h2 className="max-w-xl text-title font-bold">Enam divisi, satu arah gerak</h2>
              <p className="max-w-xs text-sm leading-relaxed text-ink-muted">
                Arahkan kursor ke kartu untuk melihat ketua divisi dan fokus kerjanya.
              </p>
            </div>
            <BentoGrid divisions={divisions} />
          </div>
        </section>

        {/* 4 · STRUKTUR */}
        <Structure />

        {/* 5 · AGENDA */}
        <section id="agenda" className="bg-[#FBFAFF] pb-20 md:pb-28">
          <div className="shell">
            <div className="mb-8 flex flex-col gap-4 border-t border-line pt-10 md:mb-12 md:flex-row md:items-end md:justify-between">
              <h2 className="text-title font-bold">Agenda terdekat</h2>
              <div className="flex flex-wrap gap-2 text-xs font-medium">
                <span className="rounded-full bg-primary-soft px-3 py-1.5 text-primary-dark">Akan datang</span>
                <span className="rounded-full bg-accent-soft px-3 py-1.5 text-accent">Berlangsung</span>
                <span className="rounded-full bg-line/70 px-3 py-1.5 text-ink-muted">Selesai</span>
              </div>
            </div>
            <Agenda events={events} />
          </div>
        </section>

        {/* 6 · ASPIRASI */}
        <section id="aspirasi" className="bg-white pb-20 md:pb-28">
          <div className="shell">
            <div className="grid gap-10 rounded-2xl border border-line p-6 md:grid-cols-12 md:gap-14 md:p-12">
              <div className="md:col-span-5">
                <h2 className="text-title font-bold">Kotak aspirasi</h2>
                <p className="mt-4 max-w-sm text-base leading-relaxed text-ink-muted">
                  Kritik, saran, atau ide kegiatan — semuanya dibaca pengurus. Boleh anonim.
                </p>
                <ul className="mt-6 grid gap-2 text-sm text-ink-muted">
                  <li>Dibahas tiap rapat bulanan.</li>
                  <li>Tanpa login, boleh tanpa nama.</li>
                  <li>Balasan lewat pengumuman Medkom.</li>
                </ul>
              </div>
              <div className="md:col-span-7">
                <AspirationForm />
              </div>
            </div>
          </div>
        </section>

        {/* 7 · ARTIKEL */}
        <section id="artikel" className="bg-[#F7FAFE] pb-20 md:pb-28">
          <div className="shell">
            <div className="mb-8 flex flex-col gap-4 border-t border-line pt-10 md:mb-12 md:flex-row md:items-end md:justify-between">
              <div>
                <h2 className="text-title font-bold">Forkom CRDK</h2>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-muted">
                  Pusat riset dan informasi: artikel teknologi, karya mahasiswa, dan pengumuman prodi.
                </p>
              </div>
              <a href="#artikel" className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                Semua tulisan
                <IconArrow className="h-4 w-4" />
              </a>
            </div>

            <div className="grid gap-4 md:grid-cols-3 md:gap-6">
              {posts.map((p) => (
                <article
                  key={p.slug}
                  className="group flex flex-col rounded-2xl border border-line bg-white p-6 transition-[border-color,box-shadow] duration-300 hover:border-primary/40 hover:shadow-[0_18px_40px_-28px_rgba(14,98,196,0.55)]"
                >
                  <div className="flex items-center justify-between gap-3 text-xs">
                    <span className="rounded-full bg-primary-soft px-2.5 py-1 font-semibold text-primary-dark">{p.category}</span>
                    <time dateTime={p.date} className="text-ink-muted">
                      {postDateFormat.format(new Date(p.date))}
                    </time>
                  </div>
                  <h3 className="mt-4 text-lg font-bold leading-snug tracking-tight transition-colors group-hover:text-primary">
                    {p.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-muted">{p.excerpt}</p>
                  <p className="mt-5 text-xs font-medium text-ink-muted">Oleh {p.author}</p>
                  <a href={p.href} className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                    Baca
                    <IconArrow className="h-4 w-4" />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 8 · PENDAFTARAN */}
        <section id="gabung" className="relative isolate overflow-hidden bg-white pb-24 md:pb-32">
          <div aria-hidden className="pattern-diamond pointer-events-none absolute inset-0 -z-10" />
          <div className="shell">
            <div className="grid gap-10 rounded-2xl bg-primary-soft p-6 md:grid-cols-12 md:gap-14 md:p-12">
              <div className="md:col-span-5">
                <h2 className="text-title font-bold">Siap mulai bersama?</h2>
                <p className="mt-4 max-w-sm text-base leading-relaxed text-ink-muted">
                  Isi data lalu pilih divisi. Tim Humas menghubungi lewat email kampus dalam 3 hari kerja.
                </p>
              </div>
              <div className="md:col-span-7">
                <JoinForm divisions={divisions} />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
