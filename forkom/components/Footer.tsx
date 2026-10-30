import Image from 'next/image';
import { IconArrowUpRight, IconMail, IconMapPin } from './Icons';
import { secretariat } from '@/lib/content';

const quickLinks = [
  { href: '#visi', label: 'Visi & Misi' },
  { href: '#divisi', label: 'Divisi & Kabinet' },
  { href: '#agenda', label: 'Agenda' },
  { href: '#aspirasi', label: 'Kotak Aspirasi' },
  { href: '#artikel', label: 'Artikel & Riset' },
  { href: '#gabung', label: 'Pendaftaran' },
];

export default function Footer() {
  return (
    <footer id="kontak" className="border-t border-line bg-white pt-16">
      <div className="shell grid gap-12 pb-14 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-4">
          <Image
            src="/logo.png"
            alt="Forkom Informatika"
            width={48}
            height={48}
            className="h-12 w-auto object-contain"
          />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-ink-muted">
            Forum komunikasi mahasiswa informatika — ruang kolaborasi, karya, dan dampak.
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {secretariat.socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-line px-3.5 py-2 text-xs font-semibold transition-colors hover:border-primary hover:text-primary"
                >
                  {s.label}
                  <IconArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Navigasi cepat" className="md:col-span-3">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-ink-muted">Navigasi</h2>
          <ul className="mt-4 grid gap-2.5">
            {quickLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-sm text-ink transition-colors hover:text-primary">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-5">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-ink-muted">Sekretariat</h2>
          <address className="mt-4 not-italic text-sm leading-relaxed text-ink">
            <span className="flex gap-2.5">
              <IconMapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span>
                {secretariat.address}
                <br />
                {secretariat.city}
              </span>
            </span>
            <span className="mt-3 flex items-center gap-2.5">
              <IconMail className="h-4 w-4 shrink-0 text-primary" />
              <a href={`mailto:${secretariat.email}`} className="transition-colors hover:text-primary">
                {secretariat.email}
              </a>
            </span>
          </address>
          <p className="mt-3 text-sm text-ink-muted">{secretariat.hours}</p>
          <p className="mt-1 text-sm text-ink-muted">
            Darurat & humas:{' '}
            <a href={secretariat.whatsappHref} className="font-semibold text-ink transition-colors hover:text-primary">
              {secretariat.whatsapp}
            </a>
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <a
              href={secretariat.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost !px-4 !py-2 text-sm"
            >
              Buka peta lokasi
              <IconArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-line py-6">
        <div className="shell flex flex-col gap-2 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Forkom Informatika. Seluruh hak cipta dilindungi.</p>
          <p>Dikelola Divisi Teknologi & Inovasi.</p>
        </div>
      </div>
    </footer>
  );
}
