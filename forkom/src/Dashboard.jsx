import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { RoughNotation } from 'react-rough-notation'
import Lenis from 'lenis'
import {
  Bell,
  ChevronLeft,
  LogOut,
  Menu,
  Plus,
  Search,
  ArrowUpRight,
  Check,
  X,
  Activity,
  Users,
  Newspaper,
  Server,
} from 'lucide-react'
import { Avatar, BrandMark, GlowOrbs, Icon, Kbd, StatusBadge, StatusDot } from './ui'
import { LegalDrawer } from './Login'
import { activities, cmsRows, events, growth, metrics, navGroups, period } from './data'

const ease = [0.22, 0.61, 0.36, 1]

const members = [
  { name: 'Rizky Adhitama', email: 'rizky.a@student.univ.ac.id', initials: 'RA', division: 'Pengurus inti', year: '2023', status: 'Aktif' },
  { name: 'Nadia Prameswari', email: 'nadia.p@student.univ.ac.id', initials: 'NP', division: 'Media & informasi', year: '2023', status: 'Aktif' },
  { name: 'Salsabila Putri', email: 'salsabila.p@student.univ.ac.id', initials: 'SP', division: 'Acara', year: '2024', status: 'Aktif' },
  { name: 'Bagas Nurwanto', email: 'bagas.n@student.univ.ac.id', initials: 'BN', division: 'Repositori', year: '2024', status: 'Aktif' },
  { name: 'Yohana Sinaga', email: 'yohana.s@student.univ.ac.id', initials: 'YS', division: 'Keuangan', year: '2022', status: 'Cuti' },
  { name: 'Alif Ramadhan', email: 'alif.r@student.univ.ac.id', initials: 'AR', division: 'Acara', year: '2025', status: 'Aktif' },
]

const repos = [
  { name: 'algoritma-dasar', meta: 'Python · 42 berkas', updated: '2 hari lalu' },
  { name: 'template-laporan', meta: 'Typst · 18 berkas', updated: '6 hari lalu' },
  { name: 'website-forkom', meta: 'React · 96 berkas', updated: '1 jam lalu' },
  { name: 'arsip-soal-2025', meta: 'PDF · 31 berkas', updated: '2 minggu lalu' },
]

const kpiIcons = { members: Users, pubs: Newspaper, events: Activity, uptime: Server }

/* ---------- chart ---------- */

function smoothPath(values, w, h, pad) {
  const max = Math.max(...values)
  const min = Math.min(...values)
  const span = max - min || 1
  const pts = values.map((v, i) => [
    pad + (i * (w - pad * 2)) / (values.length - 1),
    h - pad - ((v - min) / span) * (h - pad * 2),
  ])
  let d = `M ${pts[0][0]} ${pts[0][1]}`
  for (let i = 0; i < pts.length - 1; i++) {
    const [x0, y0] = pts[i]
    const [x1, y1] = pts[i + 1]
    const mx = (x0 + x1) / 2
    d += ` C ${mx} ${y0}, ${mx} ${y1}, ${x1} ${y1}`
  }
  return { d, pts }
}

function TrendChart({ values }) {
  const W = 620
  const H = 150
  const { d, pts } = useMemo(() => smoothPath(values, W, H, 10), [values])
  const last = pts.at(-1)
  const labels = ['Nov', 'Jan', 'Mar', 'Mei', 'Jul', 'Sep', 'Okt']
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="mt-3 w-full" role="img" aria-label={`Anggota terdaftar naik dari ${values[0]} menjadi ${values.at(-1)} dalam 12 bulan`}>
      <defs>
        <linearGradient id="spark" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#00A3FF" />
          <stop offset="50%" stopColor="#0066FF" />
          <stop offset="100%" stopColor="#9333EA" />
        </linearGradient>
        <linearGradient id="sparkFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0066FF" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#0066FF" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[0.25, 0.5, 0.75, 1].map((f) => (
        <line key={f} x1="10" x2={W - 10} y1={H * f} y2={H * f} stroke="rgba(15,23,42,0.07)" strokeWidth="1" />
      ))}
      <path d={`${d} L ${last[0]} ${H} L ${pts[0][0]} ${H} Z`} fill="url(#sparkFill)" />
      <path d={d} fill="none" stroke="url(#spark)" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx={last[0]} cy={last[1]} r="6" fill="#0066FF" opacity="0.14" />
      <circle cx={last[0]} cy={last[1]} r="3" fill="#ffffff" stroke="#0066FF" strokeWidth="1.8" />
      <g fontFamily="IBM Plex Mono, monospace" fontSize="9" fill="#94A3B8">
        {labels.map((l, i) => (
          <text key={l} x={10 + (i * (W - 20)) / (labels.length - 1)} y={H - 1} textAnchor={i === 0 ? 'start' : i === labels.length - 1 ? 'end' : 'middle'}>
            {l}
          </text>
        ))}
      </g>
    </svg>
  )
}

function MicroSpark({ values, tone }) {
  const W = 72
  const H = 22
  const max = Math.max(...values)
  const min = Math.min(...values)
  const span = max - min || 1
  const pts = values.map((v, i) => [
    2 + (i * (W - 4)) / (values.length - 1),
    H - 3 - ((v - min) / span) * (H - 6),
  ])
  const stroke = tone === 'violet' ? '#7928CA' : '#0066FF'
  const id = `ms-${tone}-${Math.round(values[0] + values.at(-1))}`
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} aria-hidden="true" className="opacity-80">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={stroke} stopOpacity="0.18" />
          <stop offset="100%" stopColor={stroke} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`M ${pts[0][0]} ${H} ${pts.map((p) => `L ${p[0]} ${p[1]}`).join(' ')} L ${pts.at(-1)[0]} ${H} Z`} fill={`url(#${id})`} />
      <path d={`M ${pts.map((p) => `${p[0]} ${p[1]}`).join(' L ')}`} fill="none" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  )
}

/* ---------- skeleton ---------- */

function Skeleton() {
  return (
    <div className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="glass rounded-panel p-5">
            <div className="skeleton h-8 w-8 rounded-lg" />
            <div className="skeleton mt-4 h-2.5 w-24" />
            <div className="skeleton mt-2 h-7 w-20" />
          </div>
        ))}
      </div>
      <div className="glass rounded-panel p-5">
        <div className="skeleton h-2.5 w-28" />
        <div className="skeleton mt-4 h-4 w-24" />
        <div className="skeleton mt-4 h-[140px] w-full" />
      </div>
    </div>
  )
}

/* ---------- palette ---------- */

function Palette({ open, onClose, onGo }) {
  const [q, setQ] = useState('')
  const [i, setI] = useState(0)
  const inputRef = useRef(null)

  const items = useMemo(() => {
    const nav = navGroups.flatMap((g) => g.items.map((it) => ({ id: it.id, name: it.name, group: g.label, icon: it.icon })))
    const actions = [
      { id: 'articles', name: 'Tulis publikasi baru', group: 'Aksi', icon: 'articles' },
      { id: 'members', name: 'Unduh data anggota (CSV)', group: 'Aksi', icon: 'members' },
    ]
    const all = [...nav, ...actions]
    return q ? all.filter((x) => x.name.toLowerCase().includes(q.toLowerCase())) : all
  }, [q])

  useEffect(() => {
    if (open) {
      setQ('')
      setI(0)
      const t = window.setTimeout(() => inputRef.current?.focus(), 30)
      return () => window.clearTimeout(t)
    }
  }, [open])

  useEffect(() => setI(0), [q])

  function onKey(e) {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setI((v) => Math.min(v + 1, items.length - 1))
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault()
      setI((v) => Math.max(v - 1, 0))
    }
    if (e.key === 'Enter' && items[i]) {
      onGo(items[i].id)
      onClose()
    }
  }

  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-slate-900/25 px-4 pt-[12vh] backdrop-blur-[2px]" onMouseDown={onClose}>
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.18, ease }}
        onMouseDown={(e) => e.stopPropagation()}
        className="glass w-full max-w-[520px] overflow-hidden rounded-panel"
      >
        <div className="flex items-center gap-3 border-b border-slate-200/70 px-4">
          <Search size={15} strokeWidth={1.5} className="text-slate-400" />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={onKey}
            placeholder="Cari halaman, publikasi, atau aksi"
            className="h-11 flex-1 bg-transparent text-[13px] text-ink outline-none placeholder:text-slate-400"
            aria-label="Pencarian cepat"
          />
          <Kbd>esc</Kbd>
        </div>
        <div className="max-h-[300px] overflow-y-auto p-1.5">
          {items.length === 0 && <p className="px-3 py-6 text-center text-[12.5px] text-slate-400">Tidak ada hasil untuk “{q}”</p>}
          {items.map((it, idx) => (
            <button
              key={`${it.id}-${it.name}`}
              onMouseEnter={() => setI(idx)}
              onClick={() => {
                onGo(it.id)
                onClose()
              }}
              className={`flex w-full items-center gap-3 rounded-[8px] px-2.5 py-2 text-left transition-colors ${
                i === idx ? 'bg-[#0066FF]/[0.07]' : ''
              }`}
            >
              <Icon name={it.icon} size={15} className="text-slate-400" />
              <span className="flex-1 text-[12.5px] text-ink">{it.name}</span>
              <span className="font-mono text-[9.5px] tracking-[0.02em] text-slate-400">{it.group}</span>
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3 border-t border-slate-200/70 px-4 py-2 text-[10.5px] text-slate-400">
          <span className="inline-flex items-center gap-1"><Kbd>↑</Kbd><Kbd>↓</Kbd> pilih</span>
          <span className="inline-flex items-center gap-1"><Kbd>↵</Kbd> buka</span>
        </div>
      </motion.div>
    </div>
  )
}

/* ---------- sidebar ---------- */

function SidebarContent({ collapsed, active, onGo, role, onLogout }) {
  return (
    <>
      <div className={`flex h-[62px] items-center ${collapsed ? 'justify-center' : 'gap-2.5 px-4'}`}>
        <BrandMark size={24} />
        {!collapsed && (
          <div className="min-w-0">
            <div className="truncate text-[12px] font-semibold leading-tight tracking-[-0.01em] text-ink">FORKOM INFORMATIKA</div>
            <div className="mt-0.5 inline-flex items-center rounded-full border border-slate-200/80 bg-white/70 px-1.5 py-px font-mono text-[8.5px] tracking-[0.02em] text-slate-500">
              v2.4 enterprise
            </div>
          </div>
        )}
      </div>

      <nav className="flex-1 overflow-y-auto px-2 pb-2">
        {navGroups.map((g) => (
          <div key={g.label} className="mt-4 first:mt-1">
            {!collapsed && <div className="px-2 pb-1.5 text-[10px] font-medium text-slate-400">{g.label}</div>}
            {g.items.map((it) => {
              const on = active === it.id
              return (
                <div key={it.id} className="relative mb-0.5">
                  {on && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 rounded-[10px] border border-[#0066FF]/25 bg-[#0066FF]/[0.08]"
                    />
                  )}
                  <button
                    onClick={() => onGo(it.id)}
                    title={collapsed ? it.name : undefined}
                    aria-current={on ? 'page' : undefined}
                    aria-label={it.name}
                    className={`relative flex h-9 w-full items-center gap-2.5 rounded-[10px] px-2 text-[12.5px] transition-colors duration-150 ${
                      on ? 'font-medium text-[#0B0F19]' : 'text-slate2 hover:bg-slate-900/[0.04] hover:text-ink'
                    } ${collapsed ? 'justify-center' : ''}`}
                  >
                    <Icon name={it.icon} size={16} className={on ? 'text-[#0066FF]' : 'text-slate-400'} />
                    {!collapsed && <span className="flex-1 truncate text-left">{it.name}</span>}
                    {!collapsed && it.count && <span className="font-mono text-[10px] text-slate-400 tnum">{it.count}</span>}
                  </button>
                </div>
              )
            })}
          </div>
        ))}
      </nav>

      <div className="border-t border-slate-200/70 p-2">
        <div className={`flex items-center gap-2.5 rounded-[12px] p-1.5 ${collapsed ? 'justify-center' : 'border border-white/80 bg-white/55'}`}>
          <span className="relative">
            <Avatar initials={role === 'admin' ? 'RA' : 'AR'} size={28} />
            <span className="absolute -bottom-0.5 -right-0.5 h-2 w-2 rounded-full border-2 border-white bg-emerald-500" />
          </span>
          {!collapsed && (
            <div className="min-w-0 flex-1">
              <div className="truncate text-[11.5px] font-medium leading-tight text-ink">{role === 'admin' ? 'Rizky Adhitama' : 'Alif Ramadhan'}</div>
              <div className="mt-0.5 truncate font-mono text-[9px] text-[#0066FF]">
                {role === 'admin' ? 'Super admin' : 'Mahasiswa'}
              </div>
            </div>
          )}
          {!collapsed && (
            <button onClick={onLogout} className="btn-quiet h-7 w-7 px-0" aria-label="Keluar">
              <LogOut size={14} strokeWidth={1.5} />
            </button>
          )}
        </div>
      </div>
    </>
  )
}

/* ---------- dashboard ---------- */

export default function Dashboard({ role, onLogout }) {
  const [collapsed, setCollapsed] = useState(false)
  const [mobile, setMobile] = useState(false)
  const [palette, setPalette] = useState(false)
  const [notifOpen, setNotifOpen] = useState(false)
  const [active, setActive] = useState('overview')
  const [loading, setLoading] = useState(true)
  const [legal, setLegal] = useState(null)
  const [bellRead, setBellRead] = useState(false)
  const mainRef = useRef(null)
  const innerRef = useRef(null)

  useEffect(() => {
    const t = window.setTimeout(() => setLoading(false), 600)
    return () => window.clearTimeout(t)
  }, [])

  useEffect(() => {
    const lenis = new Lenis({ wrapper: mainRef.current, content: innerRef.current, duration: 1 })
    let id = requestAnimationFrame(function loop(t) {
      lenis.raf(t)
      id = requestAnimationFrame(loop)
    })
    return () => {
      cancelAnimationFrame(id)
      lenis.destroy()
    }
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setPalette((v) => !v)
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    const root = mainRef.current
    if (!root) return
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (vis[0]) setActive(vis[0].target.id)
      },
      { root, rootMargin: '-20% 0px -60% 0px', threshold: [0.1, 0.4, 0.8] }
    )
    document.querySelectorAll('[data-section]').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  const go = useCallback((id) => {
    const el = document.getElementById(id)
    if (el) {
      setActive(id)
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
    setMobile(false)
  }, [])

  const isAdmin = role === 'admin'

  return (
    <>
      <div className="relative flex h-screen overflow-hidden">
        <GlowOrbs variant="quiet" />

        {/* desktop sidebar */}
        <motion.aside
          animate={{ width: collapsed ? 76 : 262 }}
          transition={{ duration: 0.22, ease }}
          className="relative z-20 hidden shrink-0 flex-col border-r border-slate-200/70 bg-white/70 backdrop-blur-xl lg:flex"
        >
          <SidebarContent collapsed={collapsed} active={active} onGo={go} role={role} onLogout={onLogout} />
          <button
            onClick={() => setCollapsed((v) => !v)}
            className="flex h-9 items-center justify-center border-t border-slate-200/70 text-slate-400 transition-colors hover:bg-slate-900/[0.04] hover:text-ink"
            aria-label={collapsed ? 'Buka sidebar' : 'Ringkas sidebar'}
          >
            <motion.span animate={{ rotate: collapsed ? 180 : 0 }} transition={{ duration: 0.22, ease }}>
              <ChevronLeft size={15} strokeWidth={1.5} />
            </motion.span>
          </button>
        </motion.aside>

        {/* mobile drawer */}
        <AnimatePresence>
          {mobile && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="fixed inset-0 z-40 bg-slate-900/30 backdrop-blur-[2px] lg:hidden"
                onClick={() => setMobile(false)}
              />
              <motion.aside
                initial={{ x: -280 }}
                animate={{ x: 0 }}
                exit={{ x: -280 }}
                transition={{ duration: 0.24, ease }}
                className="fixed inset-y-0 left-0 z-50 flex w-[262px] flex-col border-r border-slate-200 bg-[#F8FAFC] lg:hidden"
              >
                <div className="flex flex-1 flex-col overflow-hidden">
                  <SidebarContent collapsed={false} active={active} onGo={go} role={role} onLogout={onLogout} />
                </div>
                <button onClick={() => setMobile(false)} className="btn-quiet m-2 justify-center" aria-label="Tutup menu">
                  <X size={14} strokeWidth={1.5} /> Tutup
                </button>
              </motion.aside>
            </>
          )}
        </AnimatePresence>

        <div className="relative z-10 flex min-w-0 flex-1 flex-col">
          {/* topbar */}
          <header className="relative z-30 flex h-[62px] shrink-0 items-center gap-3 border-b border-slate-200/70 bg-white/55 px-4 backdrop-blur-xl sm:px-6">
            <button onClick={() => setMobile(true)} className="btn-quiet h-8 w-8 px-0 lg:hidden" aria-label="Buka menu">
              <Menu size={17} strokeWidth={1.5} />
            </button>

            <button
              onClick={() => setPalette(true)}
              className="group flex h-9 max-w-[340px] flex-1 items-center gap-2 rounded-[9px] border border-slate-200/90 bg-white/70 px-2.5 text-left transition-colors hover:border-slate-300 hover:bg-white"
            >
              <Search size={14} strokeWidth={1.5} className="text-slate-400" />
              <span className="flex-1 truncate text-[12px] text-slate-400">Cari anggota, publikasi, acara</span>
              <span className="hidden items-center gap-1 sm:flex">
                <Kbd>⌘</Kbd>
                <Kbd>K</Kbd>
              </span>
            </button>

            <div className="ml-auto flex items-center gap-1.5">
              <div className="relative">
                <button
                  onClick={() => {
                    setNotifOpen((v) => !v)
                    setBellRead(true)
                  }}
                  className="btn-quiet relative h-8 w-8 px-0"
                  aria-label="Notifikasi"
                  aria-expanded={notifOpen}
                >
                  <Bell size={16} strokeWidth={1.5} />
                  {!bellRead && <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-[#7928CA]" />}
                </button>
                <AnimatePresence>
                  {notifOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.16, ease }}
                      className="glass absolute right-0 top-11 w-[300px] overflow-hidden rounded-panel"
                    >
                      <div className="flex items-center justify-between border-b border-slate-200/70 px-3 py-2">
                        <span className="label">Notifikasi</span>
                        <span className="font-mono text-[9.5px] text-[#7928CA]">3 baru</span>
                      </div>
                      {[
                        ['Nadia Prameswari', 'menandai draf siap tinjau', '12 mnt'],
                        ['Sistem', 'cadangan harian selesai', '1 j'],
                        ['Salsabila Putri', 'meminta 4 kursi tambahan', '3 j'],
                      ].map(([who, what, t]) => (
                        <div key={what} className="flex items-start gap-2.5 border-b border-slate-200/60 px-3 py-2.5 last:border-0">
                          <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7928CA]" />
                          <p className="flex-1 text-[11.5px] leading-snug text-slate2">
                            <span className="text-ink">{who}</span> {what}
                          </p>
                          <span className="font-mono text-[9.5px] text-slate-400">{t}</span>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="hidden items-center gap-1.5 rounded-[8px] border border-slate-200/90 bg-white/70 px-2 py-1 sm:flex">
                <Check size={11} strokeWidth={2} className="text-[#0066FF]" />
                <span className="font-mono text-[9.5px] text-slate-600">
                  {isAdmin ? 'Super admin' : 'Mahasiswa'}
                </span>
              </div>

              <button className="btn-primary shine ml-1 hidden h-8 px-4 text-[12px] sm:inline-flex" onClick={() => go('articles')} disabled={!isAdmin}>
                <Plus size={14} strokeWidth={2} />
                Buat publikasi
              </button>
            </div>
          </header>

          {/* canvas */}
          <main ref={mainRef} className="relative flex-1 overflow-y-auto">
            <div ref={innerRef} className="mx-auto max-w-[1400px] px-4 py-6 sm:px-6 sm:py-7">
              <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <div className="mb-2 flex items-center gap-2">
                    <span className="h-1 w-1 rounded-full bg-[#0066FF]" />
                    <span className="label">Ikhtisar · {period}</span>
                  </div>
                  <h1 className="text-[26px] font-semibold leading-tight tracking-[-0.03em] text-ink sm:text-[30px]">
                    Selamat datang,{' '}
                    <RoughNotation type="highlight" color="rgba(0,163,255,0.18)" animationDuration={1000} show>
                      {isAdmin ? 'Ketua Himpunan' : 'Alif'}
                    </RoughNotation>
                  </h1>
                  <p className="mt-2 max-w-[64ch] text-[12.5px] leading-relaxed text-slate2">
                    {isAdmin
                      ? 'Empat hal perlu perhatian minggu ini: satu draf menunggu tinjauan, dua acara hampir penuh, dan satu repositori belum diperbarui.'
                      : 'Kamu bisa membaca arsip, mendaftar acara, dan mengunduh materi. Perubahan isi hanya untuk pengurus.'}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <StatusDot label="Sinkron 2 menit lalu" tone="live" />
                  <span className="hidden font-mono text-[10px] text-slate-400 sm:block">08.14 WIB</span>
                </div>
              </div>

              {loading ? (
                <Skeleton />
              ) : (
                <div className="grid gap-4">
                  <section id="overview" data-section className="scroll-mt-24">
                    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                      {metrics.map((m) => {
                        const KpiIcon = kpiIcons[m.key]
                        const warm = m.tone === 'violet'
                        return (
                          <div key={m.key} className="glass card-hover relative overflow-hidden rounded-panel p-5">
                            <div
                              aria-hidden="true"
                              className={`absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent to-transparent ${warm ? 'via-[#7928CA]/50' : 'via-[#0066FF]/50'}`}
                            />
                            <div className="flex items-start justify-between">
                              <span
                                className={`flex h-8 w-8 items-center justify-center rounded-[10px] border ${
                                  warm ? 'border-[#7928CA]/20 bg-[#7928CA]/[0.07] text-[#7928CA]' : 'border-[#0066FF]/20 bg-[#0066FF]/[0.07] text-[#0066FF]'
                                }`}
                              >
                                <KpiIcon size={15} strokeWidth={1.5} />
                              </span>
                              <span className="font-mono text-[9.5px] text-slate-400">{m.vs}</span>
                            </div>
                            <div className="mt-3.5 label">{m.label}</div>
                            <div className="mt-1 flex flex-wrap items-end justify-between gap-2">
                              <div className="flex items-baseline gap-2">
                                <span className="text-[27px] font-semibold leading-none tracking-[-0.03em] text-ink tnum">{m.value}</span>
                                <span className={`font-mono text-[10px] ${warm ? 'text-[#7928CA]' : 'text-[#0066FF]'}`}>{m.delta}</span>
                              </div>
                              <MicroSpark values={m.spark} tone={m.tone} />
                            </div>
                            <p className="mt-1.5 text-[10.5px] text-slate-400">{m.note}</p>
                          </div>
                        )
                      })}
                    </div>
                  </section>

                  <div className="grid gap-4 xl:grid-cols-[1.45fr_1fr]">
                    <section className="glass rounded-panel p-5">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <div className="label">Pertumbuhan anggota</div>
                          <div className="mt-1 flex items-baseline gap-2">
                            <span className="text-[22px] font-semibold tracking-[-0.02em] text-ink tnum">2.840</span>
                            <span className="font-mono text-[10px] text-[#0066FF]">+1.020 / 12 bulan</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-3 font-mono text-[9.5px] text-slate-400">
                          <span className="inline-flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-[#0066FF]" />terdaftar</span>
                          <span className="inline-flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-[#7928CA]" />proyeksi</span>
                        </div>
                      </div>
                      <TrendChart values={growth} />
                      <p className="mt-1 text-[10.5px] text-slate-400">Puncak kenaikan terjadi setelah open recruitment September.</p>
                    </section>

                    <section className="glass rounded-panel">
                      <div className="flex items-center justify-between border-b border-slate-200/70 px-5 py-3">
                        <h2 className="text-[12px] font-semibold text-ink">Aktivitas terbaru</h2>
                        <button className="text-[10.5px] text-slate-400 transition-colors hover:text-ink">Semua log</button>
                      </div>
                      <ul className="px-5">
                        {activities.map((a) => (
                          <li key={a.target} className="flex items-center gap-3 border-b border-slate-200/60 py-2.5 last:border-0">
                            <Avatar initials={a.initials} size={26} tone={a.kind === 'Acara' ? 'violet' : 'cyan'} />
                            <p className="min-w-0 flex-1 text-[11.5px] leading-snug text-slate2">
                              <span className="text-ink">{a.actor}</span> {a.action} <span className="text-ink">{a.target}</span>
                            </p>
                            <span className="hidden shrink-0 font-mono text-[9px] text-slate-400 sm:block">{a.time}</span>
                          </li>
                        ))}
                      </ul>
                    </section>
                  </div>

                  <section id="articles" data-section className="scroll-mt-24">
                    <div className="glass overflow-hidden rounded-panel">
                      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/70 px-5 py-3">
                        <div className="flex items-center gap-2">
                          <h2 className="text-[12px] font-semibold text-ink">Publikasi terbaru</h2>
                          <span className="rounded-full border border-slate-200 bg-white/70 px-1.5 py-0.5 font-mono text-[9px] text-slate-500">CMS</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[9.5px] text-slate-400">148 konten · 21 draf</span>
                          <button className="inline-flex items-center gap-1 text-[10.5px] text-slate2 transition-colors hover:text-ink">
                            Buka CMS <ArrowUpRight size={11} strokeWidth={1.5} />
                          </button>
                        </div>
                      </div>
                      <div className="overflow-x-auto">
                        <table className="w-full min-w-[660px] border-collapse text-left">
                          <thead>
                            <tr className="border-b border-slate-200/70">
                              {['Judul', 'Penulis', 'Tanggal', 'Status', 'Tayangan'].map((h) => (
                                <th key={h} className="px-5 py-2 text-[10px] font-normal text-slate-400">
                                  {h}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {cmsRows.map((r) => (
                              <tr key={r.title} className="border-b border-slate-200/50 transition-colors last:border-0 hover:bg-[#0066FF]/[0.035]">
                                <td className="max-w-[380px] px-5 py-2.5">
                                  <div className="truncate text-[12px] text-ink">{r.title}</div>
                                  <div className="mt-0.5 font-mono text-[9px] text-slate-400">{r.tag}</div>
                                </td>
                                <td className="whitespace-nowrap px-5 py-2.5 text-[11.5px] text-slate2">{r.author}</td>
                                <td className="whitespace-nowrap px-5 py-2.5 font-mono text-[10px] text-slate-400">{r.date}</td>
                                <td className="px-5 py-2.5">
                                  <StatusBadge status={r.status} />
                                </td>
                                <td className="px-5 py-2.5 font-mono text-[10px] text-slate-400 tnum">{r.views}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </section>

                  <div className="grid gap-4 xl:grid-cols-[1fr_1.45fr]">
                    <section id="events" data-section className="scroll-mt-24 glass rounded-panel">
                      <div className="flex items-center justify-between border-b border-slate-200/70 px-5 py-3">
                        <h2 className="text-[12px] font-semibold text-ink">Agenda terdekat</h2>
                        <span className="font-mono text-[9.5px] text-slate-400">3 mendatang</span>
                      </div>
                      <ul className="px-5">
                        {events.map((ev) => {
                          const m = ev.seats.match(/(\d+)\/(\d+)/)
                          const pct = m ? Math.round((+m[1] / +m[2]) * 100) : 0
                          return (
                            <li key={ev.title} className="border-b border-slate-200/60 py-3 last:border-0">
                              <div className="flex items-baseline gap-3">
                                <span className="w-10 shrink-0 font-mono text-[10px] text-slate2 tnum">{ev.date}</span>
                                <span className="min-w-0 flex-1 truncate text-[12px] text-ink">{ev.title}</span>
                              </div>
                              <div className="mt-2 flex items-center gap-2.5 pl-[52px]">
                                <div className="h-[3px] flex-1 overflow-hidden rounded-full bg-slate-900/[0.07]">
                                  <div
                                    className="h-full rounded-full bg-gradient-to-r from-[#0066FF] to-[#9333EA]"
                                    style={{ width: `${pct}%` }}
                                  />
                                </div>
                                <span className="font-mono text-[9px] text-slate-400">{ev.seats}</span>
                              </div>
                            </li>
                          )
                        })}
                      </ul>
                    </section>

                    <section id="members" data-section className="scroll-mt-24 glass overflow-hidden rounded-panel">
                      <div className="flex items-center justify-between border-b border-slate-200/70 px-5 py-3">
                        <div className="flex items-center gap-2">
                          <h2 className="text-[12px] font-semibold text-ink">Database anggota</h2>
                          <span className="font-mono text-[9.5px] text-slate-400">2.840 terdaftar</span>
                        </div>
                        <button className="btn-quiet h-7 px-2 text-[10.5px]" disabled={!isAdmin}>
                          Ekspor CSV
                        </button>
                      </div>
                      <div className="overflow-x-auto">
                        <table className="w-full min-w-[520px] border-collapse text-left">
                          <thead>
                            <tr className="border-b border-slate-200/70">
                              {['Nama', 'Divisi', 'Angkatan', 'Status'].map((h) => (
                                <th key={h} className="px-5 py-2 text-[10px] font-normal text-slate-400">
                                  {h}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {members.map((m) => (
                              <tr key={m.email} className="border-b border-slate-200/50 transition-colors last:border-0 hover:bg-[#0066FF]/[0.035]">
                                <td className="px-5 py-2.5">
                                  <div className="flex items-center gap-2.5">
                                    <Avatar initials={m.initials} size={22} />
                                    <div className="min-w-0">
                                      <div className="truncate text-[11.5px] text-ink">{m.name}</div>
                                      <div className="truncate font-mono text-[9px] text-slate-400">{m.email}</div>
                                    </div>
                                  </div>
                                </td>
                                <td className="whitespace-nowrap px-5 py-2.5 text-[11px] text-slate2">{m.division}</td>
                                <td className="px-5 py-2.5 font-mono text-[10px] text-slate-400 tnum">{m.year}</td>
                                <td className="px-5 py-2.5">
                                  <span className={`inline-flex items-center gap-1.5 text-[10.5px] ${m.status === 'Aktif' ? 'text-emerald-600' : 'text-slate-400'}`}>
                                    <span className={`h-1 w-1 rounded-full ${m.status === 'Aktif' ? 'bg-emerald-500' : 'bg-slate-400'}`} />
                                    {m.status}
                                  </span>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </section>
                  </div>

                  <div className="grid gap-4 xl:grid-cols-[1.45fr_1fr]">
                    <section id="repo" data-section className="scroll-mt-24 glass rounded-panel">
                      <div className="flex items-center justify-between border-b border-slate-200/70 px-5 py-3">
                        <h2 className="text-[12px] font-semibold text-ink">Repositori riset</h2>
                        <span className="font-mono text-[9.5px] text-slate-400">4 aktif</span>
                      </div>
                      <ul className="px-5">
                        {repos.map((r) => (
                          <li key={r.name} className="flex items-center gap-3 border-b border-slate-200/60 py-2.5 last:border-0">
                            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#0066FF]/70" />
                            <span className="flex-1 truncate font-mono text-[11px] text-ink">{r.name}</span>
                            <span className="hidden font-mono text-[9px] text-slate-400 sm:block">{r.meta}</span>
                            <span className="font-mono text-[9px] text-slate-400">{r.updated}</span>
                          </li>
                        ))}
                      </ul>
                    </section>

                    <section id="settings" data-section className="scroll-mt-24 glass rounded-panel">
                      <div className="border-b border-slate-200/70 px-5 py-3">
                        <h2 className="text-[12px] font-semibold text-ink">Konfigurasi sistem</h2>
                      </div>
                      <div className="px-5">
                        {[
                          ['Ringkasan email mingguan', 'Setiap Senin, 07.00', true],
                          ['Tampilkan email di direktori', 'Terlihat oleh anggota', false],
                          ['Peringatan draf menumpuk', 'Setelah 5 hari', true],
                        ].map(([name, note, on]) => (
                          <div key={name} className="flex items-center justify-between gap-4 border-b border-slate-200/60 py-3 last:border-0">
                            <div className="min-w-0">
                              <div className="text-[11.5px] text-ink">{name}</div>
                              <div className="text-[10px] text-slate-400">{note}</div>
                            </div>
                            <Switch defaultOn={on} label={name} disabled={!isAdmin} />
                          </div>
                        ))}
                      </div>
                      <div className="flex flex-wrap gap-4 border-t border-slate-200/70 px-5 py-3 text-[10.5px] text-slate-400">
                        <button onClick={() => setLegal('tos')} className="transition-colors hover:text-ink">
                          Ketentuan layanan
                        </button>
                        <button onClick={() => setLegal('privacy')} className="transition-colors hover:text-ink">
                          Kebijakan privasi
                        </button>
                        <span className="ml-auto font-mono">v2.4.0</span>
                      </div>
                    </section>
                  </div>

                  <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/70 py-4 text-[10px] text-slate-400">
                    <span>Forkom Informatika · Sekretariat Lab 3, Gedung B</span>
                    <span className="font-mono">arsip dibuka 08.14 WIB</span>
                  </footer>
                </div>
              )}
            </div>
          </main>
        </div>
      </div>

      <Palette open={palette} onClose={() => setPalette(false)} onGo={go} />
      <LegalDrawer kind={legal} onClose={() => setLegal(null)} />
    </>
  )
}

function Switch({ defaultOn = false, label, disabled }) {
  const [on, setOn] = useState(defaultOn)
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      disabled={disabled}
      onClick={() => setOn((v) => !v)}
      className={`relative h-[18px] w-[32px] shrink-0 rounded-full transition-colors duration-150 disabled:opacity-50 ${
        on ? 'bg-gradient-to-r from-[#0066FF] to-[#7928CA]' : 'bg-slate-300'
      }`}
    >
      <span
        className={`absolute top-[2px] h-[14px] w-[14px] rounded-full bg-white shadow-sm transition-transform duration-150 ${
          on ? 'translate-x-[16px]' : 'translate-x-[2px]'
        }`}
      />
    </button>
  )
}
