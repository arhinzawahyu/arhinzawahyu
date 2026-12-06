import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Login, { LegalDrawer } from './Login'
import Dashboard from './Dashboard'

const ease = [0.22, 0.61, 0.36, 1]

export default function App() {
  const [role, setRole] = useState(() => new URLSearchParams(location.search).get('as'))
  const [legal, setLegal] = useState(null)

  return (
    <>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={role ?? 'login'}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24, ease }}
        >
          {role ? (
            <Dashboard role={role} onLogout={() => setRole(null)} />
          ) : (
            <Login onLogin={setRole} openLegal={setLegal} />
          )}
        </motion.div>
      </AnimatePresence>
      <LegalDrawer kind={legal} onClose={() => setLegal(null)} />
    </>
  )
}
