import { useEffect, useState } from 'react'
import { Logo } from './Logo'
import { Container } from './Container'
import { navLinks as NAV_LINKS } from '../data/content'

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-[var(--ease-signature)] ${
          scrolled || menuOpen
            ? 'bg-[var(--color-ivory)]/90 backdrop-blur-md shadow-[var(--shadow-whisper)]'
            : 'bg-transparent'
        }`}
      >
        <Container className="flex h-20 items-center justify-between sm:h-24">
          <a href="#accueil" aria-label="Retour à l'accueil — Cyril Billet, préparation mentale">
            <Logo />
          </a>

          <nav className="hidden items-center gap-10 lg:flex" aria-label="Navigation principale">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[0.82rem] font-medium tracking-[0.06em] uppercase text-[var(--color-forest-soft)] transition-colors duration-300 hover:text-[var(--color-forest)]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href="#contact"
            className="hidden rounded-[var(--radius-sm)] border border-[var(--color-forest)]/25 px-6 py-2.5 text-[0.78rem] font-medium tracking-[0.06em] uppercase text-[var(--color-forest)] transition-all duration-300 hover:border-[var(--color-forest)]/60 lg:inline-flex"
          >
            Prendre contact
          </a>

          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-[var(--radius-sm)] text-[var(--color-forest)] lg:hidden"
            aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="relative block h-4 w-6">
              <span
                className={`absolute left-0 top-0 h-[1.5px] w-full bg-current transition-transform duration-300 ease-[var(--ease-signature)] ${
                  menuOpen ? 'translate-y-[7px] rotate-45' : ''
                }`}
              />
              <span
                className={`absolute left-0 bottom-0 h-[1.5px] w-full bg-current transition-transform duration-300 ease-[var(--ease-signature)] ${
                  menuOpen ? '-translate-y-[7px] -rotate-45' : ''
                }`}
              />
            </span>
          </button>
        </Container>
      </header>

      <div
        id="mobile-nav"
        className={`fixed inset-x-0 top-20 bottom-0 z-40 overflow-y-auto bg-[var(--color-ivory)] transition-opacity duration-300 ease-[var(--ease-signature)] sm:top-24 lg:hidden ${
          menuOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <Container className="flex flex-col gap-1 py-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="border-b border-[var(--color-forest)]/8 py-4 text-[0.95rem] font-medium text-[var(--color-forest-deep)]"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="mt-5 rounded-[var(--radius-sm)] bg-[var(--color-forest)] px-6 py-3.5 text-center text-[0.8rem] font-medium tracking-[0.08em] uppercase text-[var(--color-ivory)]"
          >
            Prendre contact
          </a>
        </Container>
      </div>
    </>
  )
}
