import { IconArrowUpRight } from './Icons';
import type { EventStatus, ForkomEvent } from '@/lib/content';

const statusStyle: Record<EventStatus, { label: string; className: string }> = {
  upcoming: { label: 'Akan datang', className: 'bg-primary-soft text-primary-dark' },
  ongoing: { label: 'Berlangsung', className: 'bg-accent-soft text-accent' },
  completed: { label: 'Selesai', className: 'bg-line/70 text-ink-muted' },
};

const monthFormat = new Intl.DateTimeFormat('id-ID', { month: 'short' });
const dayFormat = new Intl.DateTimeFormat('id-ID', { day: '2-digit' });

export default function Agenda({ events }: { events: ForkomEvent[] }) {
  return (
    <ol className="relative">
      <span aria-hidden className="absolute left-[3.25rem] top-2 bottom-2 hidden w-px bg-line md:block" />
      {events.map((e) => {
        const date = new Date(e.date);
        const status = statusStyle[e.status];
        const external = e.href.startsWith('http');

        return (
          <li key={e.slug} className="group relative border-b border-line py-6 first:pt-0 last:border-0 md:flex md:gap-8 md:py-8">
            <div className="mb-4 flex items-baseline gap-3 md:mb-0 md:block md:w-20 md:shrink-0 md:text-center">
              <p className="text-2xl font-bold leading-none tabular-nums md:text-3xl">{dayFormat.format(date)}</p>
              <p className="text-xs font-semibold uppercase tracking-widest text-ink-muted md:mt-1">
                {monthFormat.format(date)} {date.getFullYear()}
              </p>
            </div>

            <div className="md:flex md:flex-1 md:items-start md:justify-between md:gap-8">
              <div className="md:max-w-xl">
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider ${status.className}`}>
                    {status.label}
                  </span>
                  <span className="text-xs font-medium text-ink-muted">{e.kind}</span>
                </div>
                <h3 className="mt-3 text-lg font-bold tracking-tight transition-colors group-hover:text-primary md:text-xl">
                  {e.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{e.description}</p>
              </div>

              <a
                href={e.href}
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="mt-4 inline-flex shrink-0 items-center gap-1.5 rounded-full border border-line px-4 py-2 text-sm font-semibold transition-colors hover:border-primary hover:text-primary md:mt-0"
              >
                {e.hrefLabel}
                <IconArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
