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
import { Avatar, BrandMark, GlowOrbs, Icon, Kbd, Modal, StatusBadge, StatusDot } from './ui'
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
    <svg viewBox={`0 0 ${W} ${H}`} className="mt-3 w-full" role="img" aria-label={`Anggota aktif naik dari ${values[0]} menjadi ${values.at(-1)} dalam 12 bulan`}>
      <defs>
        <linearGradient id="spark" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#00A3FF" />
          <stop offset="55%" stopColor="#0052FF" />
          <stop offset="100%" stopColor="#9D00FF" />
        </linearGradient>
        <linearGradient id="sparkFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0052FF" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#9D00FF" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[0.25, 0.5, 0.75, 1].map((f) => (
        <line key={f} x1="10" x2={W - 10} y1={H * f} y2={H * f} stroke="rgba(148,163,184,0.1)" strokeWidth="1" />
      ))}
      <path d={`${d} L ${last[0]} ${H} L ${pts[0][0]} ${H} Z`} fill="url(#sparkFill)" />
      <path d={d} fill="none" stroke="url(#spark)" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx={last[0]} cy={last[1]} r="6" fill="#00A3FF" opacity="0.18" />
      <circle cx={last[0]} cy={last[1]} r="3" fill="#05070E" stroke="#00A3FF" strokeWidth="1.8" />
      <g fontFamily="IBM Plex Mono, monospace" fontSize="9" fill="#64748B">
        {labels.map((l, i) => (
          <text key={l} x={10 + (i * (W - 20)) / (labels.length - 1)} y={H - 1} textAnchor={i === 0 ? 'start' : i === labels.length - 1 ? 'end' : 'middle'}>
            {l}
          </text>
        ))}
      </g>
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
      <div className="glass rounded-panel p-5">
        <div className="skeleton h-3 w-40" />
        {[0, 1, 2, 3].map((r) => (
          <div key={r} className="mt-4 flex items-center gap-3">
            <div className="skeleton h-7 w-7 rounded-full" />
            <div className="skeleton h-2.5 flex-1" />
            <div className="skeleton h-2.5 w-16" />
          </div>
        ))}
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
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 px-4 pt-[12vh] backdrop-blur-[3px]" onMouseDown={onClose}>
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.18, ease }}
        onMouseDown={(e) => e.stopPropagation()}
        className="glass w-full max-w-[520px] overflow-hidden rounded-panel"
      >
        <div className="flex items-center gap-3 border-b border-white/[0.08] px-4">
          <Search size={15} strokeWidth={1.5} className="text-dim" />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={onKey}
            placeholder="Cari halaman, publikasi, atau aksi"
            className="h-11 flex-1 bg-transparent text-[13px] text-white outline-none placeholder:text-dim"
            aria-label="Pencarian cepat"
          />
          <Kbd>esc</Kbd>
        </div>
        <div className="max-h-[300px] overflow-y-auto p-1.5">
          {items.length === 0 && <p className="px-3 py-6 text-center text-[12.5px] text-dim">Tidak ada hasil untuk “{q}”</p>}
          {items.map((it, idx) => (
            <button
              key={`${it.id}-${it.name}`}
              onMouseEnter={() => setI(idx)}
              onClick={() => {
                onGo(it.id)
                onClose()
              }}
              className={`flex w-full items-center gap-3 rounded-[8px] px-2.5 py-2 text-left transition-colors ${
                i === idx ? 'bg-white/[0.07]' : ''
              }`}
            >
              <Icon name={it.icon} size={15} className="text-dim" />
              <span className="flex-1 text-[12.5px]">{it.name}</span>
              <span className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-dim">{it.group}</span>
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3 border-t border-white/[0.08] px-4 py-2 text-[10.5px] text-dim">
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
      <div className={`flex h-[58px] items-center ${collapsed ? 'justify-center' : 'gap-2.5 px-4'}`}>
        <BrandMark size={24} />
        {!collapsed && (
          <div className="min-w-0">
            <div className="truncate text-[12px] font-semibold leading-tight tracking-[-0.01em]">FORKOM INFORMATIKA</div>
            <div className="font-mono text-[9px] uppercase tracking-[0.16em] text-dim">CMS · arsip</div>
          </div>
        )}
      </div>

      <nav className="flex-1 overflow-y-auto px-2 pb-2">
        {navGroups.map((g) => (
          <div key={g.label} className="mt-4 first:mt-1">
            {!collapsed && <div className="px-2 pb-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-dim">{g.label}</div>}
            {g.items.map((it) => {
              const on = active === it.id
              return (
                <div key={it.id} className="relative mb-0.5">
                  {on && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 rounded-[9px] bg-gradient-to-r from-[#00A3FF]/20 to-transparent shadow-[inset_0_0_0_1px_rgba(0,163,255,0.22)]"
                    />
                  )}
                  <button
                    onClick={() => onGo(it.id)}
                    title={collapsed ? it.name : undefined}
                    aria-current={on ? 'page' : undefined}
                    aria-label={it.name}
                    className={`relative flex h-[34px] w-full items-center gap-2.5 rounded-[9px] px-2 text-[12.5px] transition-colors duration-150 ${
                      on ? 'text-white' : 'text-silver hover:bg-white/[0.05] hover:text-white'
                    } ${collapsed ? 'justify-center' : ''}`}
                  >
                    <Icon name={it.icon} size={16} className={on ? 'text-[#00A3FF]' : 'text-dim'} />
                    {!collapsed && <span className="flex-1 truncate text-left">{it.name}</span>}
                    {!collapsed && it.count && <span className="font-mono text-[10px] text-dim tnum">{it.count}</span>}
                    {on && !collapsed && <span className="h-1 w-1 rounded-full bg-[#00A3FF] shadow-[0_0_8px_#00A3FF]" />}
                  </button>
                </div>
              )
            })}
          </div>
        ))}
      </nav>

      <div className="border-t border-white/[0.07] p-2">
        <div className={`flex items-center gap-2.5 rounded-[10px] p-1.5 ${collapsed ? 'justify-center' : 'bg-white/[0.03]'}`}>
          <span className="relative">
            <Avatar initials={role === 'admin' ? 'RA' : 'AR'} size={28} />
            <span className="absolute -bottom-0.5 -right-0.5 h-2 w-2 rounded-full border-2 border-[#0A0F1E] bg-emerald-400" />
          </span>
          {!collapsed && (
            <div className="min-w-0 flex-1">
              <div className="truncate text-[11.5px] font-medium leading-tight">{role === 'admin' ? 'Rizky Adhitama' : 'Alif Ramadhan'}</div>
              <div className="mt-0.5 truncate font-mono text-[9px] uppercase tracking-[0.1em] text-[#00A3FF]">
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
          animate={{ width: collapsed ? 74 : 258 }}
          transition={{ duration: 0.22, ease }}
          className="relative z-20 hidden shrink-0 flex-col border-r border-white/[0.07] bg-[rgba(9,13,26,0.55)] backdrop-blur-2xl lg:flex"
        >
          <SidebarContent collapsed={collapsed} active={active} onGo={go} role={role} onLogout={onLogout} />
          <button
            onClick={() => setCollapsed((v) => !v)}
            className="flex h-9 items-center justify-center border-t border-white/[0.07] text-dim transition-colors hover:bg-white/[0.04] hover:text-white"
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
                className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden"
                onClick={() => setMobile(false)}
              />
              <motion.aside
                initial={{ x: -280 }}
                animate={{ x: 0 }}
                exit={{ x: -280 }}
                transition={{ duration: 0.24, ease }}
                className="fixed inset-y-0 left-0 z-50 flex w-[258px] flex-col border-r border-white/10 bg-[#070B16] lg:hidden"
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
          <header className="relative z-30 flex h-[58px] shrink-0 items-center gap-3 border-b border-white/[0.07] bg-[rgba(5,7,14,0.55)] px-4 backdrop-blur-2xl sm:px-6">
            <button onClick={() => setMobile(true)} className="btn-quiet h-8 w-8 px-0 lg:hidden" aria-label="Buka menu">
              <Menu size={17} strokeWidth={1.5} />
            </button>

            <button
              onClick={() => setPalette(true)}
              className="group flex h-9 max-w-[340px] flex-1 items-center gap-2 rounded-[9px] border border-white/[0.08] bg-white/[0.03] px-2.5 text-left transition-colors hover:border-white/20 hover:bg-white/[0.05]"
            >
              <Search size={14} strokeWidth={1.5} className="text-dim" />
              <span className="flex-1 truncate text-[12px] text-dim">Cari anggota, publikasi, acara</span>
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
                  {!bellRead && (
                    <span className="absolute -right-0.5 -top-0.5 flex h-[14px] min-w-[14px] items-center justify-center rounded-full bg-[#9D00FF] px-1 font-mono text-[8.5px] font-medium text-white shadow-[0_0_10px_rgba(157,0,255,0.8)]">
                      3
                    </span>
                  )}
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
                      <div className="flex items-center justify-between border-b border-white/[0.08] px-3 py-2">
                        <span className="label">Notifikasi</span>
                        <span className="font-mono text-[9.5px] text-[#9D00FF]">3 baru</span>
                      </div>
                      {[
                        ['Nadia Prameswari', 'menandai draf siap tinjau', '12 mnt'],
                        ['Sistem', 'cadangan harian selesai', '1 j'],
                        ['Salsabila Putri', 'meminta 4 kursi tambahan', '3 j'],
                      ].map(([who, what, t]) => (
                        <div key={what} className="flex items-start gap-2.5 border-b border-white/[0.06] px-3 py-2.5 last:border-0">
                          <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9D00FF] shadow-[0_0_6px_#9D00FF]" />
                          <p className="flex-1 text-[11.5px] leading-snug text-silver">
                            <span className="text-white">{who}</span> {what}
                          </p>
                          <span className="font-mono text-[9.5px] text-dim">{t}</span>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="hidden items-center gap-1.5 rounded-[8px] border border-white/[0.09] bg-white/[0.03] px-2 py-1 sm:flex">
                <Check size={11} strokeWidth={2} className="text-[#00A3FF]" />
                <span className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-silver">
                  {isAdmin ? 'Super admin' : 'Mahasiswa'}
                </span>
              </div>

              <button className="btn-primary shine ml-1 hidden h-8 px-4 text-[12px] sm:inline-flex" onClick={() => go('articles')} disabled={!isAdmin}>
                <Plus size={14} strokeWidth={2} />
                Tulis
              </button>
            </div>
          </header>

          {/* canvas */}
          <main ref={mainRef} className="relative flex-1 overflow-y-auto">
            <div ref={innerRef} className="mx-auto max-w-[1400px] px-4 py-6 sm:px-6 sm:py-7">
              {/* page head */}
              <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <div className="mb-2 flex items-center gap-2">
                    <span className="h-1 w-1 rounded-full bg-[#00A3FF] shadow-[0_0_8px_#00A3FF]" />
                    <span className="label">Ikhtisar · {period}</span>
                  </div>
                  <h1 className="text-[26px] font-semibold leading-tight tracking-[-0.025em] sm:text-[30px]">
                    Selamat datang,{' '}
                    <RoughNotation type="highlight" color="rgba(157,0,255,0.28)" animationDuration={1000} show>
                      {isAdmin ? 'Admin Utama' : 'Alif'}
                    </RoughNotation>
                  </h1>
                  <p className="mt-2 max-w-[64ch] text-[12.5px] leading-relaxed text-silver">
                    {isAdmin
                      ? 'Empat hal perlu perhatian minggu ini: satu draf menunggu tinjauan, dua acara hampir penuh, dan satu repositori belum diperbarui.'
                      : 'Kamu bisa membaca arsip, mendaftar acara, dan mengunduh materi. Perubahan isi hanya untuk pengurus.'}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <StatusDot label="Sinkron 2 menit lalu" tone="live" />
                  <span className="hidden font-mono text-[10px] text-dim sm:block">08.14 WIB</span>
                </div>
              </div>

              {loading ? (
                <Skeleton />
              ) : (
                <div className="grid gap-4">
                  {/* KPI */}
                  <section id="overview" data-section className="scroll-mt-24">
                    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                      {metrics.map((m, i) => {
                        const KpiIcon = kpiIcons[m.key]
                        const warm = i % 2 === 1
                        return (
                          <div key={m.key} className="glass card-hover group relative overflow-hidden rounded-panel p-5">
                            <div
                              aria-hidden="true"
                              className={`absolute inset-x-0 top-0 h-px ${warm ? 'bg-gradient-to-r from-transparent via-[#9D00FF]/70 to-transparent' : 'bg-gradient-to-r from-transparent via-[#00A3FF]/70 to-transparent'}`}
                            />
                            <div className="flex items-start justify-between">
                              <span
                                className={`flex h-8 w-8 items-center justify-center rounded-[9px] border ${
                                  warm ? 'border-[#9D00FF]/25 bg-[#9D00FF]/10 text-[#dca6ff]' : 'border-[#00A3FF]/25 bg-[#00A3FF]/10 text-[#7fd2ff]'
                                }`}
                              >
                                <KpiIcon size={15} strokeWidth={1.5} />
                              </span>
                              <span className="font-mono text-[10px] text-dim">{m.vs}</span>
                            </div>
                            <div className="mt-3.5 label">{m.label}</div>
                            <div className="mt-1 flex items-baseline gap-2">
                              <span className="text-[27px] font-semibold leading-none tracking-[-0.03em] tnum">{m.value}</span>
                              <span className={`font-mono text-[10px] ${warm ? 'text-[#dca6ff]' : 'text-[#7fd2ff]'}`}>{m.delta}</span>
                            </div>
                            <p className="mt-1.5 text-[10.5px] text-dim">{m.note}</p>
                          </div>
                        )
                      })}
                    </div>
                  </section>

                  {/* growth + activity */}
                  <div className="grid gap-4 xl:grid-cols-[1.45fr_1fr]">
                    <section className="glass rounded-panel p-5">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <div className="label">Pertumbuhan anggota</div>
                          <div className="mt-1 flex items-baseline gap-2">
                            <span className="text-[22px] font-semibold tracking-[-0.02em] tnum">1.420</span>
                            <span className="font-mono text-[10px] text-[#7fd2ff]">+159 / 12 bulan</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-3 font-mono text-[9.5px] text-dim">
                          <span className="inline-flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-[#00A3FF]" />aktif</span>
                          <span className="inline-flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-[#9D00FF]" />proyeksi</span>
                        </div>
                      </div>
                      <TrendChart values={growth} />
                      <p className="mt-1 text-[10.5px] text-dim">Puncak kenaikan terjadi setelah open recruitment September.</p>
                    </section>

                    <section className="glass rounded-panel">
                      <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-3">
                        <h2 className="text-[12px] font-semibold">Aktivitas terbaru</h2>
                        <button className="text-[10.5px] text-dim transition-colors hover:text-white">Semua log</button>
                      </div>
                      <ul className="px-5">
                        {activities.map((a) => (
                          <li key={a.target} className="flex items-center gap-3 border-b border-white/[0.06] py-2.5 last:border-0">
                            <Avatar initials={a.initials} size={26} tone={a.kind === 'Acara' ? 'violet' : 'cyan'} />
                            <p className="min-w-0 flex-1 text-[11.5px] leading-snug text-silver">
                              <span className="text-white">{a.actor}</span> {a.action} <span className="text-white">{a.target}</span>
                            </p>
                            <span className="hidden shrink-0 font-mono text-[9px] text-dim sm:block">{a.time}</span>
                          </li>
                        ))}
                      </ul>
                    </section>
                  </div>

                  {/* CMS table */}
                  <section id="articles" data-section className="scroll-mt-24">
                    <div className="glass overflow-hidden rounded-panel">
                      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.07] px-5 py-3">
                        <div className="flex items-center gap-2">
                          <h2 className="text-[12px] font-semibold">Publikasi terbaru</h2>
                          <span className="rounded-full border border-white/[0.09] px-1.5 py-0.5 font-mono text-[9px] text-dim">CMS</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[9.5px] text-dim">96 terbit · 12 draf</span>
                          <button className="inline-flex items-center gap-1 text-[10.5px] text-silver transition-colors hover:text-white">
                            Buka CMS <ArrowUpRight size={11} strokeWidth={1.5} />
                          </button>
                        </div>
                      </div>
                      <div className="overflow-x-auto">
                        <table className="w-full min-w-[660px] border-collapse text-left">
                          <thead>
                            <tr className="border-b border-white/[0.07]">
                              {['Judul', 'Penulis', 'Tanggal', 'Status', 'Tayangan'].map((h) => (
                                <th key={h} className="px-5 py-2 font-mono text-[9px] font-normal uppercase tracking-[0.14em] text-dim">
                                  {h}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {cmsRows.map((r) => (
                              <tr key={r.title} className="border-b border-white/[0.05] transition-colors last:border-0 hover:bg-white/[0.035]">
                                <td className="max-w-[380px] px-5 py-2.5">
                                  <div className="truncate text-[12px] text-white">{r.title}</div>
                                  <div className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.1em] text-dim">{r.tag}</div>
                                </td>
                                <td className="whitespace-nowrap px-5 py-2.5 text-[11.5px] text-silver">{r.author}</td>
                                <td className="whitespace-nowrap px-5 py-2.5 font-mono text-[10px] text-dim">{r.date}</td>
                                <td className="px-5 py-2.5">
                                  <StatusBadge status={r.status} />
                                </td>
                                <td className="px-5 py-2.5 font-mono text-[10px] text-dim tnum">{r.views}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </section>

                  {/* agenda + members */}
                  <div className="grid gap-4 xl:grid-cols-[1fr_1.45fr]">
                    <section id="events" data-section className="scroll-mt-24 glass rounded-panel">
                      <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-3">
                        <h2 className="text-[12px] font-semibold">Agenda terdekat</h2>
                        <span className="font-mono text-[9.5px] text-dim">3 mendatang</span>
                      </div>
                      <ul className="px-5">
                        {events.map((ev) => {
                          const m = ev.seats.match(/(\d+)\/(\d+)/)
                          const pct = m ? Math.round((+m[1] / +m[2]) * 100) : 0
                          return (
                            <li key={ev.title} className="border-b border-white/[0.06] py-3 last:border-0">
                              <div className="flex items-baseline gap-3">
                                <span className="w-10 shrink-0 font-mono text-[10px] text-silver tnum">{ev.date}</span>
                                <span className="min-w-0 flex-1 truncate text-[12px] text-white">{ev.title}</span>
                              </div>
                              <div className="mt-2 flex items-center gap-2.5 pl-[52px]">
                                <div className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/[0.08]">
                                  <div
                                    className="h-full rounded-full bg-gradient-to-r from-[#00A3FF] to-[#9D00FF]"
                                    style={{ width: `${pct}%` }}
                                  />
                                </div>
                                <span className="font-mono text-[9px] text-dim">{ev.seats}</span>
                              </div>
                            </li>
                          )
                        })}
                      </ul>
                    </section>

                    <section id="members" data-section className="scroll-mt-24 glass overflow-hidden rounded-panel">
                      <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-3">
                        <div className="flex items-center gap-2">
                          <h2 className="text-[12px] font-semibold">Data anggota</h2>
                          <span className="font-mono text-[9.5px] text-dim">1.420 terdaftar</span>
                        </div>
                        <button className="btn-quiet h-7 px-2 text-[10.5px]" disabled={!isAdmin}>
                          Ekspor CSV
                        </button>
                      </div>
                      <div className="overflow-x-auto">
                        <table className="w-full min-w-[520px] border-collapse text-left">
                          <thead>
                            <tr className="border-b border-white/[0.07]">
                              {['Nama', 'Divisi', 'Angkatan', 'Status'].map((h) => (
                                <th key={h} className="px-5 py-2 font-mono text-[9px] font-normal uppercase tracking-[0.14em] text-dim">
                                  {h}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {members.map((m) => (
                              <tr key={m.email} className="border-b border-white/[0.05] transition-colors last:border-0 hover:bg-white/[0.035]">
                                <td className="px-5 py-2.5">
                                  <div className="flex items-center gap-2.5">
                                    <Avatar initials={m.initials} size={22} />
                                    <div className="min-w-0">
                                      <div className="truncate text-[11.5px] text-white">{m.name}</div>
                                      <div className="truncate font-mono text-[9px] text-dim">{m.email}</div>
                                    </div>
                                  </div>
                                </td>
                                <td className="whitespace-nowrap px-5 py-2.5 text-[11px] text-silver">{m.division}</td>
                                <td className="px-5 py-2.5 font-mono text-[10px] text-dim tnum">{m.year}</td>
                                <td className="px-5 py-2.5">
                                  <span className={`inline-flex items-center gap-1.5 text-[10.5px] ${m.status === 'Aktif' ? 'text-emerald-300' : 'text-dim'}`}>
                                    <span className={`h-1 w-1 rounded-full ${m.status === 'Aktif' ? 'bg-emerald-400 shadow-[0_0_6px_#34d399]' : 'bg-slate-500'}`} />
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

                  {/* repo + settings */}
                  <div className="grid gap-4 xl:grid-cols-[1.45fr_1fr]">
                    <section id="repo" data-section className="scroll-mt-24 glass rounded-panel">
                      <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-3">
                        <h2 className="text-[12px] font-semibold">Repositori ilmiah</h2>
                        <span className="font-mono text-[9.5px] text-dim">4 aktif</span>
                      </div>
                      <ul className="px-5">
                        {repos.map((r) => (
                          <li key={r.name} className="flex items-center gap-3 border-b border-white/[0.06] py-2.5 last:border-0">
                            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#00A3FF]/70 shadow-[0_0_6px_#00A3FF]" />
                            <span className="flex-1 truncate font-mono text-[11px] text-white">{r.name}</span>
                            <span className="hidden font-mono text-[9px] text-dim sm:block">{r.meta}</span>
                            <span className="font-mono text-[9px] text-dim">{r.updated}</span>
                          </li>
                        ))}
                      </ul>
                    </section>

                    <section id="settings" data-section className="scroll-mt-24 glass rounded-panel">
                      <div className="border-b border-white/[0.07] px-5 py-3">
                        <h2 className="text-[12px] font-semibold">Pengaturan sistem</h2>
                      </div>
                      <div className="px-5">
                        {[
                          ['Ringkasan email mingguan', 'Setiap Senin, 07.00', true],
                          ['Tampilkan email di direktori', 'Terlihat oleh anggota', false],
                          ['Peringatan draf menumpuk', 'Setelah 5 hari', true],
                        ].map(([name, note, on]) => (
                          <div key={name} className="flex items-center justify-between gap-4 border-b border-white/[0.06] py-3 last:border-0">
                            <div className="min-w-0">
                              <div className="text-[11.5px] text-white">{name}</div>
                              <div className="text-[10px] text-dim">{note}</div>
                            </div>
                            <Switch defaultOn={on} label={name} disabled={!isAdmin} />
                          </div>
                        ))}
                      </div>
                      <div className="flex flex-wrap gap-4 border-t border-white/[0.07] px-5 py-3 text-[10.5px] text-dim">
                        <button onClick={() => setLegal('tos')} className="transition-colors hover:text-white">
                          Ketentuan layanan
                        </button>
                        <button onClick={() => setLegal('privacy')} className="transition-colors hover:text-white">
                          Kebijakan privasi
                        </button>
                        <span className="ml-auto font-mono">v2.0.0</span>
                      </div>
                    </section>
                  </div>

                  <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] py-4 text-[10px] text-dim">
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
        on ? 'bg-gradient-to-r from-[#00A3FF] to-[#9D00FF] shadow-[0_0_12px_-2px_rgba(0,163,255,0.8)]' : 'bg-white/15'
      }`}
    >
      <span
        className={`absolute top-[2px] h-[14px] w-[14px] rounded-full bg-white transition-transform duration-150 ${
          on ? 'translate-x-[16px]' : 'translate-x-[2px]'
        }`}
      />
    </button>
  )
}
