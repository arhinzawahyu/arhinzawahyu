import { useState } from 'react'
import { motion } from 'framer-motion'
import { RoughNotation } from 'react-rough-notation'
import { Lottie } from 'lottie-react'
import { ArrowRight, ArrowUpRight, Eye, EyeOff, Lock, Mail, ShieldCheck, FlaskConical } from 'lucide-react'
import { BrandMark, GlowOrbs, Kbd, Modal } from './ui'
import nodes from './assets/nodes.json'

const ease = [0.22, 0.61, 0.36, 1]

const tabs = [
  ['member', 'Mahasiswa'],
  ['admin', 'Pengurus CMS'],
]

export default function Login({ onLogin, openLegal }) {
  const [role, setRole] = useState('admin')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [reveal, setReveal] = useState(false)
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

      <div className="mx-auto flex w-full max-w-[1160px] flex-1 flex-col px-4 py-6 sm:px-6 sm:py-10">
        <div className="flex items-center justify-between pb-6">
          <div className="flex items-center gap-2.5">
            <BrandMark size={26} />
            <span className="text-[13px] font-semibold tracking-[-0.01em] text-ink">Forkom Informatika</span>
          </div>
          <span className="label hidden sm:block">portal resmi · sejak 2009</span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease }}
          className="glass relative flex-1 overflow-hidden rounded-[26px]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent"
          />

          <div className="grid h-full lg:grid-cols-[1.04fr_0.96fr]">
            {/* showcase */}
            <div className="relative flex flex-col justify-between gap-10 px-6 py-8 sm:px-10 sm:py-10">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0066FF]/25 bg-[#0066FF]/[0.07] px-2.5 py-1 font-mono text-[10px] tracking-[0.04em] text-[#0066FF]">
                  Ekosistem himpunan
                </span>

                <h1 className="mt-5 max-w-[22ch] text-[30px] font-semibold leading-[1.1] tracking-[-0.03em] text-ink sm:text-[38px]">
                  Portal resmi{' '}
                  <RoughNotation type="underline" color="#0066FF" strokeWidth={2} padding={[1, 3]} animationDuration={900} show>
                    Forum Komunikasi Informatika
                  </RoughNotation>
                </h1>
                <p className="mt-4 max-w-[44ch] text-[13px] leading-relaxed text-slate2">
                  Satu tempat untuk arsip anggota, publikasi, agenda, dan dokumen riset. Dikelola pengurus
                  divisi, dibaca seluruh mahasiswa informatika.
                </p>
              </div>

              <div className="relative mx-auto w-full max-w-[420px]">
                <div className="relative rounded-[18px] border border-white/70 bg-white/40 p-3">
                  <Lottie src={nodes} autoplay loop style={{ width: '100%', height: 190 }} aria-hidden="true" />

                  <div className="absolute -left-2 top-4 hidden items-center gap-2 rounded-[12px] border border-white/90 bg-white/85 px-3 py-2 shadow-[0_12px_24px_-14px_rgba(0,82,255,0.35)] backdrop-blur-md sm:flex">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inset-0 rounded-full bg-emerald-400/70 animate-ping-soft" />
                      <span className="relative h-2 w-2 rounded-full bg-emerald-500" />
                    </span>
                    <div className="leading-tight">
                      <div className="text-[11.5px] font-medium text-ink">1.420 mahasiswa</div>
                      <div className="text-[9.5px] text-slate-400">terhubung minggu ini</div>
                    </div>
                  </div>

                  <div className="absolute -right-2 bottom-6 hidden items-center gap-2 rounded-[12px] border border-white/90 bg-white/85 px-3 py-2 shadow-[0_12px_24px_-14px_rgba(121,40,202,0.35)] backdrop-blur-md sm:flex">
                    <FlaskConical size={14} strokeWidth={1.5} className="text-[#7928CA]" />
                    <div className="leading-tight">
                      <div className="text-[11.5px] font-medium text-ink">12 divisi & lab</div>
                      <div className="text-[9.5px] text-slate-400">riset aktif semester ini</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t border-slate-200/70 pt-5">
                <p className="max-w-[46ch] text-[12.5px] leading-relaxed text-slate2">
                  “Arsip yang rapi membuat kerja himpunan bisa diwariskan, bukan diulang dari nol setiap
                  kepengurusan.”
                </p>
                <div className="mt-2 font-mono text-[10px] text-slate-400">
                  Ketua Forkom Informatika · periode 2025/2026
                </div>
              </div>
            </div>

            {/* form */}
            <div className="flex flex-col justify-center border-t border-white/70 bg-white/35 px-5 py-8 sm:px-8 lg:border-l lg:border-t-0">
              <div className="mx-auto w-full max-w-[380px]">
                <div className="mb-5">
                  <div className="label mb-1">Masuk</div>
                  <h2 className="text-[19px] font-semibold tracking-[-0.02em] text-ink">Gunakan akun kampus</h2>
                  <p className="mt-1 text-[12px] text-slate2">Email @student.univ.ac.id atau akun pengurus.</p>
                </div>

                <div className="glass-quiet rounded-panel p-4 sm:p-5">
                  <div className="relative mb-5 grid grid-cols-2 gap-1 rounded-full border border-slate-200/80 bg-white/60 p-1">
                    {tabs.map(([value, text]) => (
                      <button
                        key={value}
                        type="button"
                        onClick={() => setRole(value)}
                        aria-pressed={role === value}
                        className={`relative h-8 rounded-full text-[12px] font-medium transition-colors duration-200 ${
                          role === value ? 'text-ink' : 'text-slate-400 hover:text-slate-600'
                        }`}
                      >
                        {role === value && (
                          <motion.span
                            layoutId="tab-pill"
                            transition={{ duration: 0.24, ease }}
                            className="absolute inset-0 rounded-full border border-white bg-white shadow-[0_6px_16px_-8px_rgba(15,23,42,0.28)]"
                          />
                        )}
                        <span className="relative">{text}</span>
                      </button>
                    ))}
                  </div>

                  <label className="label mb-1.5 block" htmlFor="email">
                    Email
                  </label>
                  <div className="relative">
                    <Mail size={14} strokeWidth={1.5} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      id="email"
                      type="email"
                      autoComplete="username"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="field pl-9"
                      placeholder="nama@student.univ.ac.id"
                    />
                  </div>

                  <div className="mb-1.5 mt-4 flex items-baseline justify-between">
                    <label className="label" htmlFor="password">
                      Kata sandi
                    </label>
                    <button type="button" className="text-[11.5px] text-slate2 transition-colors hover:text-ink">
                      Lupa kredensial
                    </button>
                  </div>
                  <div className="relative">
                    <Lock size={14} strokeWidth={1.5} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      id="password"
                      type={reveal ? 'text' : 'password'}
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="field pl-9 pr-10"
                      placeholder="Minimal 6 karakter"
                    />
                    <button
                      type="button"
                      onClick={() => setReveal((v) => !v)}
                      className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 transition-colors hover:text-slate-600"
                      aria-label={reveal ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
                    >
                      {reveal ? <EyeOff size={14} strokeWidth={1.5} /> : <Eye size={14} strokeWidth={1.5} />}
                    </button>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-3">
                    <label className="flex cursor-pointer items-center gap-2 text-[12px] text-slate2">
                      <input
                        type="checkbox"
                        checked={remember}
                        onChange={(e) => setRemember(e.target.checked)}
                        className="h-3.5 w-3.5 rounded border-slate-300 accent-[#0066FF]"
                      />
                      Ingat sesi saya
                    </label>
                    <span className="font-mono text-[10px] text-slate-400">30 hari</span>
                  </div>

                  {error && (
                    <p role="alert" className="mt-3 text-[12px] text-rose-600">
                      {error}
                    </p>
                  )}

                  <motion.button
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    transition={{ duration: 0.16 }}
                    type="submit"
                    disabled={busy}
                    className="btn-primary shine mt-4 w-full disabled:opacity-75"
                  >
                    {busy ? 'Memverifikasi kredensial…' : 'Masuk ke portal'}
                    {!busy && <ArrowRight size={16} strokeWidth={1.5} />}
                  </motion.button>

                  <div className="mt-4 flex items-center gap-3">
                    <span className="h-px flex-1 bg-slate-200" />
                    <span className="font-mono text-[9.5px] text-slate-400">atau</span>
                    <span className="h-px flex-1 bg-slate-200" />
                  </div>

                  <button
                    type="button"
                    className="mt-3 inline-flex h-9 w-full items-center justify-center gap-2 rounded-full border border-slate-200 bg-white/70 text-[12px] font-medium text-slate-600 transition-colors hover:bg-white hover:text-ink"
                  >
                    <ShieldCheck size={14} strokeWidth={1.5} />
                    Single sign-on kampus
                  </button>
                </div>

                <div className="mt-4 flex items-center justify-between gap-3 text-[10.5px] text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    Server Lab TI 100% normal
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Kbd>⌘</Kbd>
                    <Kbd>K</Kbd>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <footer className="flex flex-wrap items-center justify-between gap-3 py-5 text-[11px] text-slate-400">
          <div className="flex items-center gap-4">
            <button onClick={() => openLegal('tos')} className="transition-colors hover:text-ink">
              Ketentuan layanan
            </button>
            <button onClick={() => openLegal('privacy')} className="transition-colors hover:text-ink">
              Kebijakan privasi
            </button>
          </div>
          <span className="font-mono">v2.4 enterprise · demo tanpa kata sandi</span>
        </footer>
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
      eyebrow="Dokumen himpunan"
      title={tos ? 'Ketentuan layanan' : 'Kebijakan privasi'}
      footer={
        <p className="font-mono text-[10.5px] text-slate-400">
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
