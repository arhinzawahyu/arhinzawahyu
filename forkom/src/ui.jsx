import { useEffect } from 'react'
import {
  IconLayoutDashboard,
  IconUsers,
  IconNews,
  IconCalendarEvent,
  IconBook2,
  IconSettings,
  IconX,
} from '@tabler/icons-react'

const glyphs = {
  'layout-dashboard': IconLayoutDashboard,
  users: IconUsers,
  news: IconNews,
  'calendar-event': IconCalendarEvent,
  'book-2': IconBook2,
  settings: IconSettings,
}

export function Icon({ name, size = 18, className = '', stroke = 1.5 }) {
  const Glyph = glyphs[name]
  if (!Glyph) return null
  return <Glyph size={size} stroke={stroke} className={className} aria-hidden="true" />
}

/** Archive index used down the whole product: 01, 02, 03. Monospace, never decorative color. */
export function Index({ n }) {
  return <span className="font-mono text-[11px] text-muted tnum">{n}</span>
}

export function SectionHead({ n, title, action }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-hairline pb-2.5">
      <div className="flex items-baseline gap-3">
        <Index n={n} />
        <h2 className="text-[13px] font-medium tracking-[-0.01em]">{title}</h2>
      </div>
      {action}
    </div>
  )
}

export function Kbd({ children }) {
  return (
    <kbd className="inline-flex h-[18px] min-w-[18px] items-center justify-center rounded border border-hairline bg-[#F1EFE8] px-1 font-mono text-[10px] leading-none text-muted">
      {children}
    </kbd>
  )
}

export function Avatar({ initials, size = 28 }) {
  return (
    <span
      className="inline-flex shrink-0 items-center justify-center rounded-full bg-[#E7E4DA] font-mono font-medium text-[#4B5058]"
      style={{ width: size, height: size, fontSize: size * 0.36 }}
      aria-hidden="true"
    >
      {initials}
    </span>
  )
}

export function StatusDot({ tone = 'good', label }) {
  const color = tone === 'good' ? 'bg-[#2C6E4F]' : 'bg-[#A33B32]'
  return (
    <span className="inline-flex items-center gap-1.5 text-[11.5px] text-secondary">
      <span className={`h-1.5 w-1.5 rounded-full ${color}`} />
      {label}
    </span>
  )
}

export function BrandMark({ size = 26 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 26 26" aria-hidden="true">
      <path
        d="M13 1.6 23 7.3v11.4L13 24.4 3 18.7V7.3L13 1.6Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path d="M9.2 8.6v8.8M9.2 13h4.6M13.8 8.6c2.6 0 4.4 1.9 4.4 4.4s-1.8 4.4-4.4 4.4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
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
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-[rgba(23,26,31,0.32)] p-4 sm:p-8">
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="w-full max-w-[640px] rounded-card bg-card hair shadow-pop"
      >
        <div className="flex items-start justify-between gap-6 border-b border-hairline px-6 py-4">
          <div>
            {eyebrow && <div className="label mb-1">{eyebrow}</div>}
            <h2 className="font-serif text-[22px] leading-tight">{title}</h2>
          </div>
          <button onClick={onClose} className="btn-quiet -mr-2 h-8 w-8 px-0" aria-label="Tutup">
            <IconX size={16} />
          </button>
        </div>
        <div className="max-h-[62vh] overflow-y-auto px-6 py-5 text-[13.5px] leading-relaxed text-secondary [&_h3]:mb-1.5 [&_h3]:mt-5 [&_h3]:text-[13px] [&_h3]:font-medium [&_h3]:text-ink [&_p]:mb-3">
          {children}
        </div>
        {footer && <div className="border-t border-hairline px-6 py-3">{footer}</div>}
      </div>
    </div>
  )
}
