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
    <kbd className="inline-flex h-[18px] min-w-[18px] items-center justify-center rounded border border-white/10 bg-white/[0.04] px-1 font-mono text-[10px] leading-none text-dim">
      {children}
    </kbd>
  )
}

export function Avatar({ initials, size = 28, tone = 'cyan' }) {
  const ring = tone === 'violet' ? 'from-[#9D00FF]/60 to-[#E000FF]/30' : 'from-[#00A3FF]/60 to-[#0052FF]/30'
  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${ring} p-[1px]`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <span
        className="flex h-full w-full items-center justify-center rounded-full bg-[#0B1020] font-mono font-medium text-slate-200"
        style={{ fontSize: size * 0.34 }}
      >
        {initials}
      </span>
    </span>
  )
}

export function StatusDot({ label, tone = 'cyan' }) {
  const color = tone === 'violet' ? 'bg-[#9D00FF]' : tone === 'live' ? 'bg-emerald-400' : 'bg-[#00A3FF]'
  return (
    <span className="inline-flex items-center gap-1.5 text-[11.5px] text-silver">
      <span className={`h-1.5 w-1.5 rounded-full ${color} shadow-[0_0_8px_currentColor]`} />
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
      className={`inline-flex h-[21px] items-center gap-1.5 rounded-full px-2 font-mono text-[10px] uppercase tracking-[0.08em] ${
        map[status] || 'token-slate'
      }`}
    >
      <span className="h-1 w-1 rounded-full bg-current" />
      {status}
    </span>
  )
}

export function BrandMark({ size = 28, glow = true }) {
  return (
    <span className="relative inline-flex" style={{ width: size, height: size }}>
      {glow && (
        <span className="absolute inset-0 -z-10 rounded-full bg-[#00A3FF]/30 blur-xl" aria-hidden="true" />
      )}
      <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
        <defs>
          <linearGradient id="knot" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#00A3FF" />
            <stop offset="52%" stopColor="#0052FF" />
            <stop offset="100%" stopColor="#9D00FF" />
          </linearGradient>
        </defs>
        <path d="M16 2.4 28.2 9.3v13.4L16 29.6 3.8 22.7V9.3L16 2.4Z" fill="none" stroke="url(#knot)" strokeWidth="1.6" />
        <path d="M11.4 11.2v9.6M11.4 16h5.9M17.3 11.2c2.9 0 4.9 2.1 4.9 4.8s-2 4.8-4.9 4.8" fill="none" stroke="url(#knot)" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    </span>
  )
}

export function GlowOrbs({ variant = 'full' }) {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[#05070E]" />
      <div
        className="orb animate-drift"
        style={{
          width: '46vw',
          height: '46vw',
          left: '-8vw',
          top: '-10vw',
          background: 'radial-gradient(circle, rgba(0,163,255,0.30) 0%, rgba(0,82,255,0.10) 45%, transparent 70%)',
        }}
      />
      {variant === 'full' && (
        <div
          className="orb animate-drift-slow"
          style={{
            width: '42vw',
            height: '42vw',
            right: '-10vw',
            bottom: '-12vw',
            background: 'radial-gradient(circle, rgba(157,0,255,0.28) 0%, rgba(224,0,255,0.08) 45%, transparent 70%)',
          }}
        />
      )}
      <div
        className="absolute inset-0 opacity-[0.55]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(148,163,184,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.045) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
          maskImage: 'radial-gradient(ellipse at 50% 0%, black, transparent 75%)',
          WebkitMaskImage: 'radial-gradient(ellipse at 50% 0%, black, transparent 75%)',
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
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/70 p-4 backdrop-blur-sm sm:p-8">
      <div role="dialog" aria-modal="true" aria-label={title} className="glass w-full max-w-[640px] rounded-glass">
        <div className="flex items-start justify-between gap-6 border-b border-white/[0.08] px-6 py-4">
          <div>
            {eyebrow && <div className="label mb-1">{eyebrow}</div>}
            <h2 className="text-[19px] font-semibold tracking-[-0.01em]">{title}</h2>
          </div>
          <button onClick={onClose} className="btn-quiet -mr-2 h-8 w-8 px-0" aria-label="Tutup">
            <X size={16} strokeWidth={1.5} />
          </button>
        </div>
        <div className="max-h-[62vh] overflow-y-auto px-6 py-5 text-[13px] leading-relaxed text-silver [&_h3]:mb-1.5 [&_h3]:mt-5 [&_h3]:text-[12.5px] [&_h3]:font-semibold [&_h3]:text-white [&_p]:mb-3">
          {children}
        </div>
        {footer && <div className="border-t border-white/[0.08] px-6 py-3">{footer}</div>}
      </div>
    </div>
  )
}
