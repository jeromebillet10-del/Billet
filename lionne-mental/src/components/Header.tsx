import { useState } from 'react'
import { Link } from 'react-router-dom'
import BurgerMenu from './BurgerMenu'

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 border-b border-royal/10 bg-ivory/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 sm:px-10">
          <Link to="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
            <span className="font-display text-xl tracking-[0.2em] text-royal sm:text-2xl">LIONNE</span>
            <span className="rounded-full border border-gold/50 bg-gold-pale px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.15em] text-gold-dark">
              Bêta
            </span>
          </Link>

          <div className="flex items-center gap-3 sm:gap-5">
            <Link
              to="/rendez-vous"
              className="hidden rounded-full bg-gradient-to-r from-gold-dark to-gold-light px-5 py-2.5 text-sm font-semibold uppercase tracking-[0.12em] text-white shadow-[0_8px_24px_-10px_rgba(200,151,63,0.8)] transition hover:brightness-105 sm:inline-block"
            >
              Prendre rendez-vous
            </Link>

            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Ouvrir le menu"
              className="group flex h-11 w-11 flex-col items-center justify-center gap-[5px] rounded-full border border-royal/15 transition hover:border-gold"
            >
              <span className="h-[1.5px] w-5 bg-royal transition group-hover:bg-gold" />
              <span className="h-[1.5px] w-5 bg-royal transition group-hover:bg-gold" />
              <span className="h-[1.5px] w-3.5 self-end mr-[13px] bg-royal transition group-hover:bg-gold" />
            </button>
          </div>
        </div>
      </header>

      <BurgerMenu open={open} onClose={() => setOpen(false)} />
    </>
  )
}
