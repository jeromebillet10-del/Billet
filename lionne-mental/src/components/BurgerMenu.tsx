import { AnimatePresence, motion } from 'framer-motion'
import { NavLink } from 'react-router-dom'

interface BurgerMenuProps {
  open: boolean
  onClose: () => void
}

const links = [
  { to: '/', label: 'Accueil' },
  { to: '/services', label: 'Services' },
  { to: '/rendez-vous', label: 'Rendez-vous' },
  { to: '/blog', label: 'Blog' },
]

export default function BurgerMenu({ open, onClose }: BurgerMenuProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 bg-ivory"
        >
          <div className="flex items-center justify-between px-6 py-5 sm:px-10">
            <span className="font-display text-xl tracking-[0.2em] text-royal">LIONNE</span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Fermer le menu"
              className="group flex h-11 w-11 items-center justify-center rounded-full border border-royal/15 transition hover:border-gold"
            >
              <span className="relative block h-4 w-5">
                <span className="absolute left-0 top-1/2 h-[1.5px] w-5 -translate-y-1/2 rotate-45 bg-royal transition group-hover:bg-gold" />
                <span className="absolute left-0 top-1/2 h-[1.5px] w-5 -translate-y-1/2 -rotate-45 bg-royal transition group-hover:bg-gold" />
              </span>
            </button>
          </div>

          <nav className="flex h-[calc(100%-96px)] flex-col items-center justify-center gap-3 px-6">
            {links.map((link, i) => (
              <motion.div
                key={link.to}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 + i * 0.06, duration: 0.4, ease: 'easeOut' }}
              >
                <NavLink
                  to={link.to}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `font-display text-4xl sm:text-6xl transition-colors hover:text-gold ${
                      isActive ? 'text-gold' : 'text-royal'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              </motion.div>
            ))}

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.36, duration: 0.4, ease: 'easeOut' }}
              className="mt-10"
            >
              <NavLink
                to="/rendez-vous"
                onClick={onClose}
                className="inline-block rounded-full bg-gradient-to-r from-gold-dark to-gold-light px-8 py-3 font-sans text-sm font-semibold uppercase tracking-[0.15em] text-white shadow-[0_10px_30px_-10px_rgba(200,151,63,0.7)] transition hover:brightness-105"
              >
                Réserver ma séance
              </NavLink>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="mt-8 text-xs uppercase tracking-[0.2em] text-royal-soft/60"
            >
              Version bêta
            </motion.p>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
