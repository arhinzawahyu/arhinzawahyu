import Image from 'next/image';
import type { Division } from '@/lib/content';

const spans = ['md:col-span-3', 'md:col-span-3', 'md:col-span-2', 'md:col-span-2', 'md:col-span-2', 'md:col-span-6'];
const sizes = ['md:text-2xl', 'md:text-2xl', 'md:text-xl', 'md:text-xl', 'md:text-xl', 'md:text-xl'];

export default function BentoGrid({ divisions }: { divisions: Division[] }) {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-6 md:gap-6">
      {divisions.map((d, i) => {
        const wide = i % spans.length === 5;

        return (
          <article
            key={d.slug}
            tabIndex={0}
            className={`group relative overflow-hidden rounded-2xl border border-line bg-white p-6 outline-none transition-[border-color,box-shadow,transform] duration-300 ease-out hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-[0_18px_40px_-28px_rgba(14,98,196,0.55)] focus-visible:-translate-y-0.5 focus-visible:border-primary/40 focus-visible:shadow-[0_18px_40px_-28px_rgba(14,98,196,0.55)] md:p-8 ${
              spans[i % spans.length]
            } ${wide ? 'md:flex md:items-start md:justify-between md:gap-12' : ''}`}
          >
            <div className={wide ? 'md:max-w-sm' : ''}>
              <div className="flex items-center gap-3">
                <Image
                  src={`/icons/${d.icon}.png`}
                  alt=""
                  width={48}
                  height={48}
                  className="h-12 w-12 shrink-0 transition-transform duration-300 ease-out group-hover:scale-110 group-focus-visible:scale-110"
                />
                <h3 className={`text-lg font-bold tracking-tight md:text-xl ${sizes[i % sizes.length]}`}>{d.name}</h3>
              </div>
              <p className="mt-1 text-sm font-medium text-accent">{d.tagline}</p>
              <p className="mt-4 text-sm leading-relaxed text-ink-muted">{d.description}</p>
            </div>

            {/* Revealed on hover / keyboard focus */}
            <div className="mt-0 max-h-0 overflow-hidden opacity-0 transition-all duration-500 ease-out group-hover:mt-5 group-hover:max-h-56 group-hover:opacity-100 group-focus-visible:mt-5 group-focus-visible:max-h-56 group-focus-visible:opacity-100">
              <dl className="grid gap-3 border-t border-line pt-4 text-sm sm:grid-cols-2 md:max-w-md">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-widest text-ink-muted">Ketua divisi</dt>
                  <dd className="mt-1 font-semibold text-ink">{d.lead}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-widest text-ink-muted">Fokus</dt>
                  <dd className="mt-1 leading-relaxed text-ink-muted">{d.focus}</dd>
                </div>
              </dl>
              <ul className="mt-3 flex flex-wrap gap-2">
                {d.goals.map((g) => (
                  <li key={g} className="rounded-full border border-line px-3 py-1 text-xs font-medium text-ink-muted">
                    {g}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        );
      })}
    </div>
  );
}
