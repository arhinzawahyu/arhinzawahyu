import { useEffect, useRef, useState } from 'react'
import { RoughNotation } from 'react-rough-notation'
import { IconArrowRight, IconArrowUpRight } from '@tabler/icons-react'
import Lenis from 'lenis'
import { BrandMark, Index, Modal, Kbd } from './ui'
import { events } from './data'

export default function Login({ onLogin, openLegal }) {
  const [role, setRole] = useState('admin')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(true)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const scrollRef = useRef(null)

  useEffect(() => {
    // Smooth scrolling only for this editorial column, so the form never drifts.
    const lenis = new Lenis({ wrapper: scrollRef.current, content: scrollRef.current.firstElementChild, duration: 1.05 })
    let id = requestAnimationFrame(function loop(t) {
      lenis.raf(t)
      id = requestAnimationFrame(loop)
    })
    return () => {
      cancelAnimationFrame(id)
      lenis.destroy()
    }
  }, [])

  function submit(e) {
    e.preventDefault()
    if (!email.trim() || password.length < 6) {
      setError('Isi email dan kata sandi minimal 6 karakter.')
      return
    }
    setError('')
    setBusy(true)
    window.setTimeout(() => {
      setBusy(false)
      onLogin(role)
    }, 450)
  }

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,46%)]">
      {/* Editorial side */}
      <div
        ref={scrollRef}
        className="relative max-h-none overflow-hidden border-hairline lg:max-h-screen lg:overflow-y-auto lg:border-r"
      >
        <div className="flex min-h-screen flex-col px-6 py-6 sm:px-10 sm:py-8">
          <header className="flex items-center justify-between gap-6">
            <div className="flex items-center gap-2.5">
              <span className="text-ink">
                <BrandMark size={26} />
              </span>
              <span className="text-[13px] font-medium tracking-[-0.01em]">Forkom Informatika</span>
            </div>
            <span className="label hidden sm:block">Arsip himpunan · sejak 2009</span>
          </header>

          <div className="mt-14 max-w-[560px] sm:mt-20">
            <div className="mb-5 flex items-center gap-2">
              <Index n="01" />
              <span className="label">Panel pengurus</span>
            </div>
            <h1 className="font-serif text-[40px] leading-[1.04] tracking-[-0.015em] sm:text-[52px]">
              Anggota, tulisan, dan agenda{' '}
              <RoughNotation type="underline" color="#1B46C2" strokeWidth={1.5} padding={[2, 3]} animationDuration={900} show>
                tersimpan
              </RoughNotation>{' '}
              di satu arsip.
            </h1>
            <p className="mt-5 max-w-[46ch] text-[15px] leading-relaxed text-secondary">
              Dipakai 428 anggota aktif dan sembilan pengurus divisi. Setiap perubahan tercatat, setiap
              draf bisa ditinjau sebelum terbit.
            </p>

            <div className="mt-10 rounded-card bg-surface p-4 hair">
              <div className="mb-3 flex items-baseline justify-between">
                <span className="label">Agenda terdekat</span>
                <span className="font-mono text-[11px] text-muted tnum">3 entri</span>
              </div>
              <ul className="divide-y divide-[rgba(23,26,31,0.07)]">
                {events.map((ev) => (
                  <li key={ev.title} className="flex items-center gap-4 py-2.5">
                    <span className="w-12 shrink-0 font-mono text-[11.5px] text-secondary tnum">{ev.date}</span>
                    <span className="min-w-0 flex-1 truncate text-[13px]">{ev.title}</span>
                    <span className="hidden shrink-0 font-mono text-[11px] text-muted sm:block">{ev.seats}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <footer className="mt-auto pt-10">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[12px] text-muted">
              <button onClick={() => openLegal('tos')} className="transition-colors hover:text-ink">
                Ketentuan layanan
              </button>
              <button onClick={() => openLegal('privacy')} className="transition-colors hover:text-ink">
                Kebijakan privasi
              </button>
              <span className="font-mono text-[11px]">v1.4.2</span>
            </div>
          </footer>
        </div>
      </div>

      {/* Form side */}
      <div className="flex min-h-screen items-center justify-center border-t border-hairline bg-[#EFEDE6] px-6 py-10 lg:border-t-0">
        <div className="w-full max-w-[380px]">
          <div className="mb-6">
            <div className="mb-2 flex items-center gap-2">
              <Index n="02" />
              <span className="label">Masuk</span>
            </div>
            <h2 className="text-[19px] font-medium tracking-[-0.015em]">Gunakan akun kampus</h2>
            <p className="mt-1 text-[13px] text-secondary">Email @student.univ.ac.id atau akun pengurus.</p>
          </div>

          <form onSubmit={submit} noValidate className="rounded-card bg-card p-5 hair">
            <label className="label mb-1.5 block" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              type="email"
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="field"
              placeholder="nama@student.univ.ac.id"
            />

            <div className="mb-1.5 mt-4 flex items-baseline justify-between">
              <label className="label" htmlFor="password">
                Kata sandi
              </label>
              <button type="button" className="text-[12px] text-secondary underline decoration-hairline underline-offset-2 transition-colors hover:text-ink">
                Lupa kredensial
              </button>
            </div>
            <input
              id="password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="field"
              placeholder="Minimal 6 karakter"
            />

            <div className="mt-4 flex items-center justify-between gap-3">
              <label className="flex cursor-pointer items-center gap-2 text-[12.5px] text-secondary">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="h-3.5 w-3.5 rounded-sm border-hairline accent-accent"
                />
                Ingat perangkat ini
              </label>
              <span className="font-mono text-[10.5px] text-muted">sesi 7 hari</span>
            </div>

            <div className="mt-4 rounded-control border border-hairline bg-[#F7F6F1] p-1">
              <div className="grid grid-cols-2 gap-1" role="group" aria-label="Mode demo">
                {[
                  ['admin', 'Pengurus'],
                  ['member', 'Anggota'],
                ].map(([value, text]) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setRole(value)}
                    aria-pressed={role === value}
                    className={`h-7 rounded-[6px] text-[12px] transition-colors duration-150 ${
                      role === value ? 'bg-card text-ink hair' : 'text-secondary hover:text-ink'
                    }`}
                  >
                    {text}
                  </button>
                ))}
              </div>
            </div>

            {error && (
              <p role="alert" className="mt-3 text-[12px] text-bad">
                {error}
              </p>
            )}

            <button type="submit" disabled={busy} className="btn-primary mt-4 w-full disabled:opacity-70">
              {busy ? 'Memeriksa…' : 'Masuk'}
              {!busy && <IconArrowRight size={16} />}
            </button>

            <p className="mt-3 text-center text-[11.5px] leading-relaxed text-muted">
              Mode demo tidak memakai kata sandi asli. Data pada panel adalah contoh.
            </p>
          </form>

          <div className="mt-5 flex items-center justify-between gap-4 text-[11.5px] text-muted">
            <button onClick={() => openLegal('privacy')} className="inline-flex items-center gap-1 transition-colors hover:text-ink">
              Data yang disimpan <IconArrowUpRight size={12} />
            </button>
            <span className="inline-flex items-center gap-1.5">
              <Kbd>⌘</Kbd>
              <Kbd>K</Kbd>
              <span>pencarian cepat</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

export function LegalDrawer({ kind, onClose }) {
  const tos = kind === 'tos'
  return (
    <Modal
      open={Boolean(kind)}
      onClose={onClose}
      eyebrow="Dokumen"
      title={tos ? 'Ketentuan layanan' : 'Kebijakan privasi'}
      footer={
        <p className="font-mono text-[11px] text-muted">
          Berlaku 1 September 2026 · disetujui rapat pengurus 27 Agustus 2026
        </p>
      }
    >
      {tos ? (
        <>
          <p>
            Panel ini dikelola Divisi Media dan Informasi Forkom Informatika dan hanya untuk anggota yang
            terdaftar pada semester berjalan.
          </p>
          <h3>1. Akun</h3>
          <p>
            Satu akun untuk satu orang. Kredensial tidak boleh dipinjamkan. Pengurus yang berhenti wajib
            menyerahkan akses paling lambat tujuh hari setelah pergantian kepengurusan.
          </p>
          <h3>2. Isi yang diterbitkan</h3>
          <p>
            Artikel, foto, dan dokumen yang diunggah harus milik penulis atau memiliki izin. Panitia berhak
            menurunkan materi yang memuat data pribadi anggota lain tanpa persetujuan.
          </p>
          <h3>3. Pemakaian wajar</h3>
          <p>
            Akses dibatasi 600 permintaan per jam per akun. Percobaan masuk yang gagal lima kali akan menahan
            akun selama 15 menit.
          </p>
          <h3>4. Penghentian</h3>
          <p>
            Akun dapat dinonaktifkan bila melanggar ketentuan ini, dengan pemberitahuan melalui email kampus
            dan kesempatan tanggapan selama tiga hari kerja.
          </p>
          <h3>5. Perubahan</h3>
          <p>Perubahan ketentuan diumumkan di panel ini paling lambat tujuh hari sebelum berlaku.</p>
        </>
      ) : (
        <>
          <p>
            Kami menyimpan data seminimal mungkin untuk menjalankan arsip himpunan. Tidak ada pelacak iklan
            atau penjualan data ke pihak ketiga.
          </p>
          <h3>Yang disimpan</h3>
          <p>
            Nama, email kampus, angkatan, divisi, dan catatan kehadiran acara. Kata sandi disimpan sebagai
            hash Argon2id, tidak pernah dalam bentuk teks biasa.
          </p>
          <h3>Berapa lama</h3>
          <p>
            Data anggota aktif disimpan selama masa studi ditambah dua tahun untuk keperluan rekap alumni.
            Log akses disimpan 90 hari, lalu dihapus otomatis.
          </p>
          <h3>Di mana</h3>
          <p>
            Basis data berada di server himpunan di Lab 3, dengan cadangan harian terenkripsi ke penyimpanan
            luar jaringan kampus.
          </p>
          <h3>Hak kamu</h3>
          <p>
            Minta salinan, koreksi, atau penghapusan data melalui diva@forkom-informatika.ac.id. Permintaan
            dijawab dalam tujuh hari kerja.
          </p>
        </>
      )}
    </Modal>
  )
}
