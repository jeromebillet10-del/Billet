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
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-ivory"
        >
          <div className="flex items-center justify-between px-6 py-4 sm:px-10">
            <span className="font-display text-lg font-semibold tracking-[0.14em] text-royal">LIONNE</span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Fermer le menu"
              className="group flex h-9 w-9 items-center justify-center"
            >
              <span className="relative block h-4 w-5">
                <span className="absolute left-0 top-1/2 h-px w-5 -translate-y-1/2 rotate-45 bg-royal transition group-hover:bg-gold" />
                <span className="absolute left-0 top-1/2 h-px w-5 -translate-y-1/2 -rotate-45 bg-royal transition group-hover:bg-gold" />
              </span>
            </button>
          </div>

          <nav className="flex h-[calc(100%-72px)] flex-col items-center justify-center gap-1">
            {links.map((link, i) => (
              <motion.div
                key={link.to}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.06 + i * 0.05, duration: 0.35, ease: 'easeOut' }}
              >
                <NavLink
                  to={link.to}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `font-display text-4xl font-medium tracking-tight transition-colors hover:text-gold sm:text-6xl ${
                      isActive ? 'text-gold' : 'text-royal'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              </motion.div>
            ))}

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.35, ease: 'easeOut' }}
              className="mt-10"
            >
              <NavLink
                to="/rendez-vous"
                onClick={onClose}
                className="inline-block rounded-full bg-gold px-7 py-3 text-sm font-medium text-white transition hover:bg-gold-dark"
              >
                Réserver ma séance
              </NavLink>
            </motion.div>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
