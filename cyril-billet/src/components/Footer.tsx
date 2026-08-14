import { Container } from './Container'
import { Logo } from './Logo'
import { navLinks } from '../data/content'

export function Footer() {
  return (
    <footer className="bg-[var(--color-forest-deep)] pb-10 pt-16 sm:pt-20">
      <Container>
        <div className="flex flex-col gap-12 border-b border-[var(--color-ivory)]/10 pb-12 sm:flex-row sm:justify-between">
          <div className="flex flex-col gap-4">
            <Logo tone="ivory" />
            <p className="max-w-xs text-[0.9rem] leading-[1.7] text-[var(--color-ivory-deep)]">
              Un accompagnement humain et sur-mesure pour préparer l'esprit, progresser et mieux
              performer.
            </p>
          </div>

          <nav aria-label="Navigation du pied de page" className="flex flex-col gap-3 sm:items-end">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[0.9rem] text-[var(--color-ivory-deep)] transition-colors duration-300 hover:text-[var(--color-ivory)]"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="flex flex-col-reverse items-center gap-4 pt-8 text-center sm:flex-row sm:justify-between sm:text-left">
          <p className="text-[0.82rem] text-[var(--color-ivory-deep)]/70">
            © {new Date().getFullYear()} Cyril Billet — Préparation mentale. Tous droits réservés.
          </p>
          <div className="flex items-center gap-6 text-[0.82rem]">
            <a href="/mentions-legales.html" className="text-[var(--color-ivory-deep)]/70 hover:text-[var(--color-ivory)]">
              Mentions légales
            </a>
            <a
              href="/politique-de-confidentialite.html"
              className="text-[var(--color-ivory-deep)]/70 hover:text-[var(--color-ivory)]"
            >
              Politique de confidentialité
            </a>
          </div>
        </div>
      </Container>
    </footer>
  )
}
