import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Lenis from 'lenis'
import {
  IconBell,
  IconChevronLeft,
  IconLogout,
  IconMenu2,
  IconPlus,
  IconSearch,
  IconArrowUpRight,
  IconCheck,
  IconX,
} from '@tabler/icons-react'
import { Avatar, BrandMark, Icon, Index, Kbd, StatusDot } from './ui'
import { LegalDrawer } from './Login'
import { activities, articles, events, growth, metrics, navGroups, period } from './data'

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
  return { d, pts, area: `${d} L ${pts.at(-1)[0]} ${h} L ${pts[0][0]} ${h} Z` }
}

function TrendChart({ values }) {
  const W = 560
  const H = 168
  const { d, pts, area } = useMemo(() => smoothPath(values, W, H, 12), [values])
  const last = pts.at(-1)
  const labels = ['Nov', 'Jan', 'Mar', 'Mei', 'Jul', 'Sep', 'Okt']
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="mt-4 w-full" role="img" aria-label={`Anggota aktif naik dari ${values[0]} menjadi ${values.at(-1)} dalam 12 bulan terakhir`}>
      {[0.25, 0.5, 0.75, 1].map((f) => (
        <line key={f} x1="12" x2={W - 12} y1={H * f} y2={H * f} stroke="rgba(23,26,31,0.08)" strokeWidth="1" />
      ))}
      <path d={area} fill="rgba(27,70,194,0.06)" />
      <path d={d} fill="none" stroke="#1B46C2" strokeWidth="1.75" strokeLinecap="round" />
      <circle cx={last[0]} cy={last[1]} r="3.5" fill="#FDFDFB" stroke="#1B46C2" strokeWidth="2" />
      <g fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fill="#8B9099">
        {labels.map((l, i) => (
          <text key={l} x={12 + (i * (W - 24)) / (labels.length - 1)} y={H - 1} textAnchor={i === 0 ? 'start' : i === labels.length - 1 ? 'end' : 'middle'}>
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
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-card border border-hairline bg-card p-5 lg:col-span-2">
          <div className="skeleton h-3 w-24" />
          <div className="skeleton mt-4 h-8 w-28" />
          <div className="skeleton mt-6 h-[150px] w-full" />
        </div>
        <div className="rounded-card border border-hairline bg-card p-5">
          {[0, 1, 2].map((i) => (
            <div key={i} className="border-b border-hairline py-4 first:pt-0 last:border-0 last:pb-0">
              <div className="skeleton h-2.5 w-20" />
              <div className="skeleton mt-2.5 h-5 w-16" />
            </div>
          ))}
        </div>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        {[0, 1].map((i) => (
          <div key={i} className="rounded-card border border-hairline bg-card p-5">
            <div className="skeleton h-3 w-32" />
            {[0, 1, 2, 3].map((r) => (
              <div key={r} className="mt-4 flex items-center gap-3">
                <div className="skeleton h-7 w-7 rounded-full" />
                <div className="skeleton h-2.5 flex-1" />
                <div className="skeleton h-2.5 w-14" />
              </div>
            ))}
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
      { id: 'new-article', name: 'Tulis artikel baru', group: 'Aksi', icon: 'news' },
      { id: 'export', name: 'Unduh rekap anggota (CSV)', group: 'Aksi', icon: 'users' },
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
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-[rgba(23,26,31,0.32)] px-4 pt-[12vh]" onMouseDown={onClose}>
      <motion.div
        initial={{ opacity: 0, y: -6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.16, ease }}
        onMouseDown={(e) => e.stopPropagation()}
        className="w-full max-w-[520px] overflow-hidden rounded-card bg-card hair shadow-pop"
      >
        <div className="flex items-center gap-3 border-b border-hairline px-4">
          <IconSearch size={16} className="text-muted" />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={onKey}
            placeholder="Cari halaman, anggota, atau aksi"
            className="h-11 flex-1 bg-transparent text-[13.5px] outline-none placeholder:text-muted"
            aria-label="Pencarian cepat"
          />
          <Kbd>esc</Kbd>
        </div>
        <div className="max-h-[300px] overflow-y-auto p-1.5">
          {items.length === 0 && <p className="px-3 py-6 text-center text-[12.5px] text-muted">Tidak ada hasil untuk “{q}”</p>}
          {items.map((it, idx) => (
            <button
              key={it.id}
              onMouseEnter={() => setI(idx)}
              onClick={() => {
                onGo(it.id)
                onClose()
              }}
              className={`flex w-full items-center gap-3 rounded-[7px] px-2.5 py-2 text-left transition-colors ${
                i === idx ? 'bg-[#ECEAE3]' : ''
              }`}
            >
              <Icon name={it.icon} size={16} className="text-muted" />
              <span className="flex-1 text-[13px]">{it.name}</span>
              <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-muted">{it.group}</span>
            </button>
          ))}
        </div>
      </motion.div>
    </div>
  )
}

/* ---------- sidebar ---------- */

function SidebarContent({ collapsed, active, onGo, role, onLogout }) {
  return (
    <>
      <div className={`flex h-14 items-center ${collapsed ? 'justify-center' : 'gap-2.5 px-4'}`}>
        <span className="text-ink">
          <BrandMark size={22} />
        </span>
        {!collapsed && (
          <div className="min-w-0">
            <div className="truncate text-[12.5px] font-medium leading-tight tracking-[-0.01em]">Forkom Informatika</div>
            <div className="font-mono text-[9.5px] uppercase tracking-[0.07em] text-muted">Panel pengurus</div>
          </div>
        )}
      </div>

      <nav className="flex-1 overflow-y-auto px-2 pb-2">
        {navGroups.map((g, gi) => (
          <div key={g.label} className="mt-4 first:mt-1">
            {!collapsed && (
              <div className="flex items-center gap-2 px-2 pb-1.5">
                <Index n={`0${gi + 1}`} />
                <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted">{g.label}</span>
              </div>
            )}
            {collapsed && gi > 0 && <div className="mx-2 mb-2 mt-1 border-t border-hairline" />}
            {g.items.map((it) => {
              const on = active === it.id
              return (
                <button
                  key={it.id}
                  onClick={() => onGo(it.id)}
                  title={collapsed ? it.name : undefined}
                  aria-current={on ? 'page' : undefined}
                  aria-label={it.name}
                  className={`mb-0.5 flex h-[34px] w-full items-center gap-2.5 rounded-[7px] px-2 text-[13px] transition-colors duration-150 ${
                    on ? 'bg-[#EAE8E0] text-ink' : 'text-secondary hover:bg-[#F0EEE8] hover:text-ink'
                  } ${collapsed ? 'justify-center' : ''}`}
                >
                  <Icon name={it.icon} size={17} className={on ? 'text-accent' : 'text-muted'} />
                  {!collapsed && <span className="flex-1 truncate text-left">{it.name}</span>}
                  {!collapsed && it.count && <span className="font-mono text-[10.5px] text-muted tnum">{it.count}</span>}
                </button>
              )
            })}
          </div>
        ))}
      </nav>

      <div className="border-t border-hairline p-2">
        <div className={`flex items-center gap-2.5 rounded-[8px] p-1.5 ${collapsed ? 'justify-center' : ''}`}>
          <Avatar initials={role === 'admin' ? 'RA' : 'AR'} size={28} />
          {!collapsed && (
            <div className="min-w-0 flex-1">
              <div className="truncate text-[12.5px] font-medium leading-tight">
                {role === 'admin' ? 'Rizky Adhitama' : 'Alif Ramadhan'}
              </div>
              <div className="mt-0.5 flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#2C6E4F]" />
                <span className="font-mono text-[9.5px] uppercase tracking-[0.06em] text-muted">
                  {role === 'admin' ? 'Super admin' : 'Anggota'}
                </span>
              </div>
            </div>
          )}
          {!collapsed && (
            <button onClick={onLogout} className="btn-quiet h-7 w-7 px-0" aria-label="Keluar">
              <IconLogout size={15} />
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
    const t = window.setTimeout(() => setLoading(false), 550)
    return () => window.clearTimeout(t)
  }, [])

  // Smooth scroll confined to the canvas, not the window.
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
      <div className="flex h-screen overflow-hidden bg-canvas">
        {/* desktop sidebar */}
        <motion.aside
          animate={{ width: collapsed ? 72 : 264 }}
          transition={{ duration: 0.2, ease }}
          className="hidden shrink-0 flex-col border-r border-hairline bg-surface lg:flex"
        >
          <SidebarContent collapsed={collapsed} active={active} onGo={go} role={role} onLogout={onLogout} />
          <button
            onClick={() => setCollapsed((v) => !v)}
            className="flex h-9 items-center justify-center border-t border-hairline text-muted transition-colors hover:bg-[#F0EEE8] hover:text-ink"
            aria-label={collapsed ? 'Buka sidebar' : 'Ringkas sidebar'}
          >
            <motion.span animate={{ rotate: collapsed ? 180 : 0 }} transition={{ duration: 0.2, ease }}>
              <IconChevronLeft size={15} />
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
                className="fixed inset-0 z-40 bg-[rgba(23,26,31,0.32)] lg:hidden"
                onClick={() => setMobile(false)}
              />
              <motion.aside
                initial={{ x: -280 }}
                animate={{ x: 0 }}
                exit={{ x: -280 }}
                transition={{ duration: 0.22, ease }}
                className="fixed inset-y-0 left-0 z-50 flex w-[264px] flex-col border-r border-hairline bg-surface lg:hidden"
              >
                <div className="flex items-center justify-between pr-2">
                  <div className="flex-1">
                    <SidebarContent collapsed={false} active={active} onGo={go} role={role} onLogout={onLogout} />
                  </div>
                  <button onClick={() => setMobile(false)} className="btn-quiet h-7 w-7 shrink-0 px-0" aria-label="Tutup menu">
                    <IconX size={16} />
                  </button>
                </div>
              </motion.aside>
            </>
          )}
        </AnimatePresence>

        <div className="flex min-w-0 flex-1 flex-col">
          {/* topbar */}
          <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center gap-3 border-b border-hairline bg-[rgba(244,243,238,0.92)] px-4 backdrop-blur-sm sm:px-6">
            <button onClick={() => setMobile(true)} className="btn-quiet h-8 w-8 px-0 lg:hidden" aria-label="Buka menu">
              <IconMenu2 size={17} />
            </button>

            <button
              onClick={() => setPalette(true)}
              className="group flex h-8 max-w-[320px] flex-1 items-center gap-2 rounded-[7px] border border-hairline bg-card px-2.5 text-left transition-colors hover:border-[rgba(23,26,31,0.16)]"
            >
              <IconSearch size={14} className="text-muted" />
              <span className="flex-1 truncate text-[12.5px] text-muted">Cari anggota, artikel, acara</span>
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
                  <IconBell size={16} />
                  {!bellRead && <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-accent" />}
                </button>
                <AnimatePresence>
                  {notifOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.14, ease }}
                      className="absolute right-0 top-10 w-[300px] overflow-hidden rounded-card bg-card hair shadow-pop"
                    >
                      <div className="border-b border-hairline px-3 py-2">
                        <span className="label">3 belum dibaca</span>
                      </div>
                      {[
                        ['Nadia Prameswari', 'menandai draf siap tinjau', '12 mnt'],
                        ['Sistem', 'cadangan harian selesai', '1 j'],
                        ['Salsabila Putri', 'meminta 4 kursi tambahan', '3 j'],
                      ].map(([who, what, t]) => (
                        <div key={what} className="flex items-start gap-2.5 border-b border-hairline px-3 py-2.5 last:border-0">
                          <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                          <p className="flex-1 text-[12px] leading-snug text-secondary">
                            <span className="text-ink">{who}</span> {what}
                          </p>
                          <span className="font-mono text-[10px] text-muted">{t}</span>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="hidden items-center gap-1.5 rounded-[7px] border border-hairline px-2 py-1 sm:flex">
                <IconCheck size={12} className="text-[#2C6E4F]" />
                <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-secondary">
                  {isAdmin ? 'Super admin' : 'Anggota'}
                </span>
              </div>

              <button className="btn-primary ml-1 hidden h-8 px-3 text-[12.5px] sm:inline-flex" onClick={() => go('articles')} disabled={!isAdmin}>
                <IconPlus size={14} />
                Tulis
              </button>
            </div>
          </header>

          {/* canvas */}
          <main ref={mainRef} className="flex-1 overflow-y-auto">
            <div ref={innerRef} className="mx-auto max-w-[1360px] px-4 py-6 sm:px-6 sm:py-8">
              {/* page head */}
              <div className="flex flex-wrap items-end justify-between gap-4 pb-6">
                <div>
                  <div className="mb-2 flex items-center gap-2">
                    <Index n="00" />
                    <span className="label">Ikhtisar · {period}</span>
                  </div>
                  <h1 className="font-serif text-[32px] leading-none tracking-[-0.01em] sm:text-[38px]">
                    Selamat datang, {isAdmin ? 'Rizky' : 'Alif'}
                  </h1>
                  <p className="mt-2.5 max-w-[58ch] text-[13px] leading-relaxed text-secondary">
                    {isAdmin
                      ? 'Empat hal perlu perhatian minggu ini: satu draf menunggu tinjauan, dua acara hampir penuh, dan satu tombol pembayaran belum diuji.'
                      : 'Kamu bisa membaca arsip, mendaftar acara, dan mengunduh materi. Perubahan isi hanya untuk pengurus.'}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <StatusDot label="Sinkron 2 menit lalu" />
                  <span className="hidden font-mono text-[10.5px] text-muted sm:block">08.14 WIB</span>
                </div>
              </div>

              {loading ? (
                <Skeleton />
              ) : (
                <div className="grid gap-4">
                  {/* metrics */}
                  <section id="overview" data-section className="scroll-mt-20">
                    <div className="grid gap-4 lg:grid-cols-3">
                      <div className="rounded-card bg-card p-5 hair lg:col-span-2">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <div className="label">Anggota aktif</div>
                            <div className="mt-1.5 flex items-baseline gap-2.5">
                              <span className="font-serif text-[40px] leading-none tnum">428</span>
                              <span className="text-[12px] text-[#2C6E4F]">+12 vs September</span>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-mono text-[10.5px] text-muted">12 bulan</div>
                            <div className="mt-1 font-mono text-[10.5px] text-muted">+159 (58%)</div>
                          </div>
                        </div>
                        <TrendChart values={growth} />
                        <p className="mt-1 text-[11.5px] text-muted">Puncak kenaikan terjadi setelah open recruitment September.</p>
                      </div>

                      <div className="rounded-card bg-card px-5 hair">
                        {metrics.slice(1).map((m) => (
                          <div key={m.key} className="border-b border-hairline py-4 last:border-0">
                            <div className="flex items-baseline justify-between gap-3">
                              <span className="text-[12.5px] text-secondary">{m.label}</span>
                              <span className="font-mono text-[10.5px] text-muted tnum">Okt</span>
                            </div>
                            <div className="mt-1 flex items-baseline gap-2">
                              <span className="text-[26px] leading-none tracking-[-0.02em] tnum">{m.value}</span>
                              <span className="text-[11.5px] text-[#2C6E4F]">{m.delta}</span>
                            </div>
                            <p className="mt-1 text-[11px] text-muted">{m.note}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </section>

                  {/* activity + agenda */}
                  <div className="grid gap-4 lg:grid-cols-[1.3fr_1fr]">
                    <section className="rounded-card bg-card hair">
                      <div className="flex items-center justify-between border-b border-hairline px-5 py-3">
                        <div className="flex items-center gap-2">
                          <Index n="01" />
                          <h2 className="text-[13px] font-medium">Aktivitas terbaru</h2>
                        </div>
                        <button className="text-[11.5px] text-secondary transition-colors hover:text-ink">Semua log</button>
                      </div>
                      <ul className="px-5">
                        {activities.map((a) => (
                          <li key={a.target} className="flex items-center gap-3 border-b border-hairline py-3 last:border-0">
                            <Avatar initials={a.initials} size={28} />
                            <p className="min-w-0 flex-1 text-[12.5px] leading-snug text-secondary">
                              <span className="text-ink">{a.actor}</span> {a.action}{' '}
                              <span className="text-ink">{a.target}</span>
                            </p>
                            <div className="hidden shrink-0 text-right sm:block">
                              <div className="font-mono text-[10px] text-muted">{a.time}</div>
                              <div className="font-mono text-[9.5px] uppercase tracking-[0.06em] text-muted">{a.kind}</div>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </section>

                    <section id="events" data-section className="scroll-mt-20 rounded-card bg-card hair">
                      <div className="flex items-center justify-between border-b border-hairline px-5 py-3">
                        <div className="flex items-center gap-2">
                          <Index n="02" />
                          <h2 className="text-[13px] font-medium">Agenda</h2>
                        </div>
                        <span className="font-mono text-[10.5px] text-muted">3 mendatang</span>
                      </div>
                      <ul className="px-5">
                        {events.map((ev) => {
                          const m = ev.seats.match(/(\d+)\/(\d+)/)
                          const pct = m ? Math.round((+m[1] / +m[2]) * 100) : 0
                          return (
                            <li key={ev.title} className="border-b border-hairline py-3.5 last:border-0">
                              <div className="flex items-baseline gap-3">
                                <span className="w-11 shrink-0 font-mono text-[11px] text-secondary tnum">{ev.date}</span>
                                <span className="min-w-0 flex-1 truncate text-[12.5px]">{ev.title}</span>
                              </div>
                              <div className="mt-2 flex items-center gap-3 pl-14">
                                <div className="h-[3px] flex-1 overflow-hidden rounded-full bg-[#E8E6DF]">
                                  <div className="h-full rounded-full bg-accent" style={{ width: `${pct}%` }} />
                                </div>
                                <span className="font-mono text-[10px] text-muted">{ev.seats}</span>
                                <span className="font-mono text-[10px] text-muted">{ev.room}</span>
                              </div>
                            </li>
                          )
                        })}
                      </ul>
                    </section>
                  </div>

                  {/* articles */}
                  <section id="articles" data-section className="scroll-mt-20">
                    <div className="rounded-card bg-card hair">
                      <div className="flex items-center justify-between border-b border-hairline px-5 py-3">
                        <div className="flex items-center gap-2">
                          <Index n="03" />
                          <h2 className="text-[13px] font-medium">Tulisan terbaru</h2>
                        </div>
                        <button className="inline-flex items-center gap-1 text-[11.5px] text-secondary transition-colors hover:text-ink">
                          Buka CMS <IconArrowUpRight size={12} />
                        </button>
                      </div>
                      <div className="grid gap-0 lg:grid-cols-[1.35fr_1fr]">
                        <article className="border-b border-hairline p-5 lg:border-b-0 lg:border-r">
                          <div className="flex items-center gap-2">
                            <span className="rounded-[4px] bg-[#ECEAE3] px-1.5 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.06em] text-secondary">
                              {articles[0].tag}
                            </span>
                            <span className="font-mono text-[10px] text-muted">Sorotan</span>
                          </div>
                          <h3 className="mt-2.5 max-w-[34ch] font-serif text-[25px] leading-[1.12] tracking-[-0.01em]">
                            {articles[0].title}
                          </h3>
                          <p className="mt-2.5 max-w-[52ch] text-[12.5px] leading-relaxed text-secondary">{articles[0].excerpt}</p>
                          <div className="mt-4 flex items-center gap-2 text-[11px] text-muted">
                            <Avatar initials="NP" size={20} />
                            <span className="text-secondary">{articles[0].author}</span>
                            <span>·</span>
                            <span className="font-mono">{articles[0].date}</span>
                            <span>·</span>
                            <span className="font-mono">{articles[0].read}</span>
                          </div>
                        </article>
                        <div className="divide-y divide-[rgba(23,26,31,0.07)]">
                          {articles.slice(1).map((a) => (
                            <article key={a.title} className="p-5">
                              <div className="flex items-center gap-2">
                                <span className="font-mono text-[9.5px] uppercase tracking-[0.06em] text-muted">{a.tag}</span>
                                <span className="font-mono text-[10px] text-muted">· {a.date}</span>
                              </div>
                              <h3 className="mt-1.5 text-[14.5px] font-medium leading-snug">{a.title}</h3>
                              <div className="mt-2 flex items-center gap-2 text-[11px] text-muted">
                                <span className="text-secondary">{a.author}</span>
                                <span className="font-mono">{a.read}</span>
                              </div>
                            </article>
                          ))}
                        </div>
                      </div>
                    </div>
                  </section>

                  {/* members */}
                  <section id="members" data-section className="scroll-mt-20">
                    <div className="overflow-hidden rounded-card bg-card hair">
                      <div className="flex items-center justify-between border-b border-hairline px-5 py-3">
                        <div className="flex items-center gap-2">
                          <Index n="04" />
                          <h2 className="text-[13px] font-medium">Direktori anggota</h2>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-[10.5px] text-muted">428 terdaftar</span>
                          <button className="btn-quiet h-7 px-2 text-[11.5px]" disabled={!isAdmin}>
                            Ekspor CSV
                          </button>
                        </div>
                      </div>
                      <div className="overflow-x-auto">
                        <table className="w-full min-w-[620px] border-collapse text-left">
                          <thead>
                            <tr className="border-b border-hairline">
                              {['Nama', 'Email', 'Divisi', 'Angkatan', 'Status'].map((h) => (
                                <th key={h} className="px-5 py-2 font-mono text-[10px] font-normal uppercase tracking-[0.08em] text-muted">
                                  {h}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {members.map((m) => (
                              <tr key={m.email} className="border-b border-hairline transition-colors last:border-0 hover:bg-[#F7F6F1]">
                                <td className="px-5 py-2.5">
                                  <div className="flex items-center gap-2.5">
                                    <Avatar initials={m.initials} size={24} />
                                    <span className="text-[12.5px]">{m.name}</span>
                                  </div>
                                </td>
                                <td className="px-5 py-2.5 font-mono text-[11px] text-secondary">{m.email}</td>
                                <td className="px-5 py-2.5 text-[12px] text-secondary">{m.division}</td>
                                <td className="px-5 py-2.5 font-mono text-[11px] text-secondary tnum">{m.year}</td>
                                <td className="px-5 py-2.5">
                                  <span
                                    className={`inline-flex items-center gap-1.5 text-[11.5px] ${
                                      m.status === 'Aktif' ? 'text-[#2C6E4F]' : 'text-muted'
                                    }`}
                                  >
                                    <span className={`h-1.5 w-1.5 rounded-full ${m.status === 'Aktif' ? 'bg-[#2C6E4F]' : 'bg-[#B4AEA1]'}`} />
                                    {m.status}
                                  </span>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </section>

                  {/* repo + settings */}
                  <div className="grid gap-4 lg:grid-cols-[1.3fr_1fr]">
                    <section id="repo" data-section className="scroll-mt-20 rounded-card bg-card hair">
                      <div className="flex items-center justify-between border-b border-hairline px-5 py-3">
                        <div className="flex items-center gap-2">
                          <Index n="05" />
                          <h2 className="text-[13px] font-medium">Repositori</h2>
                        </div>
                        <span className="font-mono text-[10.5px] text-muted">4 aktif</span>
                      </div>
                      <ul className="px-5">
                        {repos.map((r) => (
                          <li key={r.name} className="flex items-center gap-3 border-b border-hairline py-2.5 last:border-0">
                            <Icon name="book-2" size={15} className="text-muted" />
                            <span className="flex-1 truncate font-mono text-[11.5px]">{r.name}</span>
                            <span className="hidden font-mono text-[10px] text-muted sm:block">{r.meta}</span>
                            <span className="font-mono text-[10px] text-muted">{r.updated}</span>
                          </li>
                        ))}
                      </ul>
                    </section>

                    <section id="settings" data-section className="scroll-mt-20 rounded-card bg-card hair">
                      <div className="border-b border-hairline px-5 py-3">
                        <div className="flex items-center gap-2">
                          <Index n="06" />
                          <h2 className="text-[13px] font-medium">Pengaturan akun</h2>
                        </div>
                      </div>
                      <div className="px-5">
                        {[
                          ['Ringkasan email mingguan', 'Setiap Senin, 07.00', true],
                          ['Tampilkan email di direktori', 'Terlihat oleh anggota', false],
                          ['Peringatan draf menumpuk', 'Setelah 5 hari', true],
                        ].map(([name, note, on]) => (
                          <div key={name} className="flex items-center justify-between gap-4 border-b border-hairline py-3 last:border-0">
                            <div className="min-w-0">
                              <div className="text-[12.5px]">{name}</div>
                              <div className="text-[11px] text-muted">{note}</div>
                            </div>
                            <Switch defaultOn={on} label={name} disabled={!isAdmin} />
                          </div>
                        ))}
                      </div>
                      <div className="flex flex-wrap gap-4 border-t border-hairline px-5 py-3 text-[11.5px] text-muted">
                        <button onClick={() => setLegal('tos')} className="transition-colors hover:text-ink">
                          Ketentuan layanan
                        </button>
                        <button onClick={() => setLegal('privacy')} className="transition-colors hover:text-ink">
                          Kebijakan privasi
                        </button>
                        <span className="ml-auto font-mono">v1.4.2</span>
                      </div>
                    </section>
                  </div>

                  <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-hairline py-4 text-[11px] text-muted">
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
        on ? 'bg-accent' : 'bg-[#DBD7CC]'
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
