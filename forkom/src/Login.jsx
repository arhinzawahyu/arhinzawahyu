import { useState } from 'react'
import { motion } from 'framer-motion'
import { RoughNotation } from 'react-rough-notation'
import { Lottie } from 'lottie-react'
import { ArrowRight, ShieldCheck, ArrowUpRight } from 'lucide-react'
import { BrandMark, GlowOrbs, Kbd, Modal } from './ui'
import nodes from './assets/nodes.json'

const ease = [0.22, 0.61, 0.36, 1]

export default function Login({ onLogin, openLegal }) {
  const [role, setRole] = useState('admin')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(true)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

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
    }, 500)
  }

  return (
    <div className="relative flex min-h-screen flex-col">
      <GlowOrbs />

      <header className="flex items-center justify-between px-6 py-5 sm:px-10">
        <div className="flex items-center gap-2.5">
          <BrandMark size={24} />
          <span className="text-[12.5px] font-semibold tracking-[-0.01em] text-white/90">Forkom Informatika</span>
        </div>
        <span className="hidden font-mono text-[10px] uppercase tracking-[0.16em] text-dim sm:block">
          ekosistem himpunan · est. 2009
        </span>
      </header>

      <main className="flex flex-1 items-center justify-center px-5 pb-10 pt-4">
        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.99 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5, ease }}
          className="relative w-full max-w-[430px]"
        >
          {/* ambient rim behind the glass */}
          <div
            aria-hidden="true"
            className="absolute -inset-[1px] rounded-[22px] opacity-70 blur-[10px]"
            style={{
              background:
                'linear-gradient(140deg, rgba(0,163,255,0.45), rgba(5,7,14,0) 40%, rgba(157,0,255,0.4))',
            }}
          />

          <div className="glass relative rounded-[20px] p-7 sm:p-8">
            {/* specular top edge */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent"
            />

            <div className="flex flex-col items-center text-center">
              <div className="mb-5 flex h-[92px] w-[92px] items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03]">
                <Lottie src={nodes} autoplay loop style={{ width: 78, height: 78 }} aria-hidden="true" />
              </div>

              <span className="mb-2 font-mono text-[10px] uppercase tracking-[0.22em] text-dim">Portal ekosistem</span>
              <h1 className="text-[26px] font-semibold leading-tight tracking-[-0.02em]">
                FORKOM{' '}
                <RoughNotation type="underline" color="#00A3FF" strokeWidth={2} padding={2} animationDuration={900} show>
                  INFORMATIKA
                </RoughNotation>
              </h1>
              <p className="mt-2 max-w-[30ch] text-[12.5px] leading-relaxed text-silver">
                Portal ekosistem &amp; manajemen arsip himpunan
              </p>
            </div>

            <form onSubmit={submit} noValidate className="mt-7">
              <label className="label mb-1.5 block" htmlFor="email">
                Email kampus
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
                <button type="button" className="text-[11.5px] text-silver transition-colors hover:text-white">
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
                <label className="flex cursor-pointer items-center gap-2 text-[12px] text-silver">
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                    className="h-3.5 w-3.5 rounded border-white/20 bg-white/5 accent-[#00A3FF]"
                  />
                  Ingat perangkat ini
                </label>
                <span className="font-mono text-[10px] text-dim">sesi 7 hari</span>
              </div>

              {/* role switcher */}
              <div className="mt-4 rounded-control border border-white/[0.08] bg-white/[0.03] p-1">
                <div className="grid grid-cols-2 gap-1" role="group" aria-label="Mode demo">
                  {[
                    ['member', 'Mahasiswa'],
                    ['admin', 'Pengurus CMS'],
                  ].map(([value, text]) => (
                    <button
                      key={value}
                      type="button"
                      onClick={() => setRole(value)}
                      aria-pressed={role === value}
                      className={`relative h-8 rounded-[7px] text-[12px] font-medium transition-colors duration-200 ${
                        role === value
                          ? 'bg-gradient-to-b from-white/[0.14] to-white/[0.04] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.14)]'
                          : 'text-dim hover:text-silver'
                      }`}
                    >
                      {role === value && (
                        <span className="absolute inset-x-5 -bottom-px h-px bg-gradient-to-r from-transparent via-[#00A3FF] to-transparent" />
                      )}
                      {text}
                    </button>
                  ))}
                </div>
              </div>

              {error && (
                <p role="alert" className="mt-3 text-[12px] text-[#ff9c9c]">
                  {error}
                </p>
              )}

              <button type="submit" disabled={busy} className="btn-primary shine mt-4 w-full disabled:opacity-75">
                {busy ? 'Memverifikasi kredensial…' : 'Masuk ke portal'}
                {!busy && <ArrowRight size={16} strokeWidth={1.5} />}
              </button>

              <div className="mt-4 flex items-center justify-center gap-1.5 text-[11px] text-dim">
                <ShieldCheck size={12} strokeWidth={1.5} />
                <span>Data disimpan pada server himpunan · Lab 3</span>
              </div>
            </form>

            <div className="mt-6 flex items-center justify-between gap-4 border-t border-white/[0.07] pt-4">
              <button
                onClick={() => openLegal('privacy')}
                className="inline-flex items-center gap-1 text-[11px] text-dim transition-colors hover:text-silver"
              >
                Kebijakan privasi <ArrowUpRight size={11} />
              </button>
              <span className="inline-flex items-center gap-1 text-dim">
                <Kbd>⌘</Kbd>
                <Kbd>K</Kbd>
              </span>
            </div>
          </div>

          {/* live session hint */}
          <div className="mt-4 flex items-center justify-center gap-2 text-[11px] text-dim">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inset-0 rounded-full bg-emerald-400/70 animate-ping-soft" />
              <span className="relative h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </span>
            <span>Demo · tidak memakai kata sandi asli</span>
          </div>
        </motion.div>
      </main>

      <footer className="flex flex-wrap items-center justify-between gap-3 px-6 pb-6 text-[11px] text-dim sm:px-10">
        <button onClick={() => openLegal('tos')} className="transition-colors hover:text-silver">
          Ketentuan layanan
        </button>
        <span className="font-mono">v2.0.0 · build 2026.10</span>
      </footer>
    </div>
  )
}

export function LegalDrawer({ kind, onClose }) {
  const tos = kind === 'tos'
  return (
    <Modal
      open={Boolean(kind)}
      onClose={onClose}
      eyebrow="Dokumen himpunan"
      title={tos ? 'Ketentuan layanan' : 'Kebijakan privasi'}
      footer={
        <p className="font-mono text-[10.5px] text-dim">
          Berlaku 1 September 2026 · disetujui rapat pengurus 27 Agustus 2026
        </p>
      }
    >
      {tos ? (
        <>
          <p>
            Portal ini dikelola Divisi Media dan Informasi Forkom Informatika dan hanya untuk anggota yang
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
          <p>Perubahan ketentuan diumumkan di portal paling lambat tujuh hari sebelum berlaku.</p>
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
            Basis data berada pada server himpunan di Lab 3, dengan cadangan harian terenkripsi ke penyimpanan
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
