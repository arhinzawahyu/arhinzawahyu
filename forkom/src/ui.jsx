import { useEffect } from 'react'
import {
  LayoutDashboard,
  Users,
  Newspaper,
  CalendarDays,
  Library,
  Settings2,
  X,
} from 'lucide-react'

const glyphs = {
  overview: LayoutDashboard,
  members: Users,
  articles: Newspaper,
  events: CalendarDays,
  repo: Library,
  settings: Settings2,
}

export function Icon({ name, size = 18, className = '', stroke = 1.5 }) {
  const Glyph = glyphs[name]
  if (!Glyph) return null
  return <Glyph size={size} strokeWidth={stroke} className={className} aria-hidden="true" />
}

export function Kbd({ children }) {
  return (
    <kbd className="inline-flex h-[18px] min-w-[18px] items-center justify-center rounded border border-slate-200 bg-white px-1 font-mono text-[10px] leading-none text-slate-400">
      {children}
    </kbd>
  )
}

export function Avatar({ initials, size = 28, tone = 'cyan' }) {
  const ring =
    tone === 'violet'
      ? 'from-[#9333EA]/70 to-[#7928CA]/30'
      : 'from-[#0066FF]/70 to-[#00A3FF]/30'
  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${ring} p-[1px]`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <span
        className="flex h-full w-full items-center justify-center rounded-full bg-white font-mono font-medium text-slate-600"
        style={{ fontSize: size * 0.34 }}
      >
        {initials}
      </span>
    </span>
  )
}

export function StatusDot({ label, tone = 'cyan' }) {
  const color =
    tone === 'violet' ? 'bg-[#9333EA]' : tone === 'live' ? 'bg-emerald-500' : 'bg-[#0066FF]'
  return (
    <span className="inline-flex items-center gap-1.5 text-[11.5px] text-slate2">
      <span className={`h-1.5 w-1.5 rounded-full ${color}`} />
      {label}
    </span>
  )
}

export function StatusBadge({ status }) {
  const map = {
    Published: 'token-cyan',
    Review: 'token-violet',
    Draft: 'token-slate',
  }
  return (
    <span
      className={`inline-flex h-[21px] items-center gap-1.5 rounded-full px-2 font-mono text-[10px] tracking-[0.02em] ${
        map[status] || 'token-slate'
      }`}
    >
      <span className="h-1 w-1 rounded-full bg-current" />
      {status}
    </span>
  )
}

export function BrandMark({ size = 28 }) {
  return (
    <span className="relative inline-flex" style={{ width: size, height: size }}>
      <span className="absolute inset-0 -z-10 rounded-full bg-[#0066FF]/20 blur-lg" aria-hidden="true" />
      <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
        <defs>
          <linearGradient id="knot" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#00A3FF" />
            <stop offset="50%" stopColor="#0066FF" />
            <stop offset="100%" stopColor="#9333EA" />
          </linearGradient>
        </defs>
        <path d="M16 2.4 28.2 9.3v13.4L16 29.6 3.8 22.7V9.3L16 2.4Z" fill="none" stroke="url(#knot)" strokeWidth="1.7" />
        <path d="M11.4 11.2v9.6M11.4 16h5.9M17.3 11.2c2.9 0 4.9 2.1 4.9 4.8s-2 4.8-4.9 4.8" fill="none" stroke="url(#knot)" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    </span>
  )
}

/** Ambient mesh: two diffused light sources on ice white. */
export function GlowOrbs({ variant = 'full' }) {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[#F8FAFC]" />
      <div
        className="orb animate-drift"
        style={{
          width: '52vw',
          height: '52vw',
          left: '-12vw',
          top: '-14vw',
          background: 'radial-gradient(circle, rgba(0,163,255,0.16) 0%, rgba(0,163,255,0) 68%)',
        }}
      />
      {variant === 'full' && (
        <div
          className="orb animate-drift-slow"
          style={{
            width: '48vw',
            height: '48vw',
            right: '-14vw',
            bottom: '-16vw',
            background: 'radial-gradient(circle, rgba(189,0,255,0.11) 0%, rgba(189,0,255,0) 68%)',
          }}
        />
      )}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(15,23,42,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,23,42,0.035) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
          maskImage: 'radial-gradient(ellipse at 50% 0%, black, transparent 72%)',
          WebkitMaskImage: 'radial-gradient(ellipse at 50% 0%, black, transparent 72%)',
        }}
      />
    </div>
  )
}

export function Modal({ open, onClose, title, eyebrow, children, footer }) {
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-slate-900/25 p-4 backdrop-blur-[2px] sm:p-8">
      <div role="dialog" aria-modal="true" aria-label={title} className="glass w-full max-w-[640px] rounded-glass">
        <div className="flex items-start justify-between gap-6 border-b border-slate-200/70 px-6 py-4">
          <div>
            {eyebrow && <div className="label mb-1">{eyebrow}</div>}
            <h2 className="text-[19px] font-semibold tracking-[-0.01em] text-ink">{title}</h2>
          </div>
          <button onClick={onClose} className="btn-quiet -mr-2 h-8 w-8 px-0" aria-label="Tutup">
            <X size={16} strokeWidth={1.5} />
          </button>
        </div>
        <div className="max-h-[62vh] overflow-y-auto px-6 py-5 text-[13px] leading-relaxed text-slate2 [&_h3]:mb-1.5 [&_h3]:mt-5 [&_h3]:text-[12.5px] [&_h3]:font-semibold [&_h3]:text-ink [&_p]:mb-3">
          {children}
        </div>
        {footer && <div className="border-t border-slate-200/70 px-6 py-3">{footer}</div>}
      </div>
    </div>
  )
}
