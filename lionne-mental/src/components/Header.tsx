import { useState } from 'react'
import { Link } from 'react-router-dom'
import BurgerMenu from './BurgerMenu'

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 border-b border-royal/[0.06] bg-ivory/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 sm:px-10">
          <Link to="/" className="flex items-baseline gap-2.5" onClick={() => setOpen(false)}>
            <span className="font-display text-lg font-semibold tracking-[0.14em] text-royal">LIONNE</span>
            <span className="text-[10px] font-medium uppercase tracking-[0.1em] text-royal-light">Bêta</span>
          </Link>

          <div className="flex items-center gap-3 sm:gap-6">
            <Link
              to="/rendez-vous"
              className="hidden rounded-full bg-gold px-5 py-2 text-[13px] font-medium text-white transition hover:bg-gold-dark sm:inline-block"
            >
              Prendre rendez-vous
            </Link>

            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Ouvrir le menu"
              className="group flex h-9 w-9 flex-col items-center justify-center gap-[5px]"
            >
              <span className="h-px w-5 bg-royal transition group-hover:bg-gold" />
              <span className="h-px w-5 bg-royal transition group-hover:bg-gold" />
            </button>
          </div>
        </div>
      </header>

      <BurgerMenu open={open} onClose={() => setOpen(false)} />
    </>
  )
}
