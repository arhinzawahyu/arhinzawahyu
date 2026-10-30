import Image from 'next/image';
import type { Division } from '@/lib/content';

export default function BentoGrid({ divisions }: { divisions: Division[] }) {
  return (
    <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2 md:grid-cols-3">
      {divisions.map((d, i) => (
        <article key={d.slug} className="group flex flex-col border-t border-line pt-6">
          <div className="flex items-center gap-3">
            <Image
              src={`/icons/${d.icon}.png`}
              alt=""
              width={40}
              height={40}
              className="h-10 w-10 shrink-0"
            />
            <span className="text-xs font-semibold tabular-nums tracking-[0.2em] text-ink-muted">
              {String(i + 1).padStart(2, '0')}
            </span>
          </div>

          <h3 className="mt-5 text-xl font-bold tracking-tight">{d.name}</h3>
          <p className="mt-1 text-sm font-medium text-accent">{d.tagline}</p>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted">{d.description}</p>

          <dl className="mt-5 grid gap-3 border-t border-line pt-4 text-sm">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-widest text-ink-muted">Ketua divisi</dt>
              <dd className="mt-1 font-semibold text-ink">{d.lead}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-widest text-ink-muted">Fokus</dt>
              <dd className="mt-1 leading-relaxed text-ink-muted">{d.focus}</dd>
            </div>
          </dl>

          <ul className="mt-auto flex flex-wrap gap-x-4 gap-y-1 pt-4 text-xs text-ink-muted">
            {d.goals.map((g) => (
              <li key={g}>{g}</li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}
