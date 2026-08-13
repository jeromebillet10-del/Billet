import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="border-t border-royal/[0.06]">
      <div className="mx-auto max-w-6xl px-6 py-16 sm:px-10 sm:py-20">
        <div className="grid gap-12 sm:grid-cols-2 md:grid-cols-4">
          <div>
            <span className="font-display text-lg font-semibold tracking-[0.14em] text-royal">LIONNE</span>
            <p className="mt-4 max-w-[24ch] text-sm leading-relaxed text-royal-light">
              Préparation mentale au féminin.
            </p>
          </div>

          <div>
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.1em] text-royal-light">Navigation</p>
            <ul className="space-y-3 text-sm text-royal-soft">
              <li><Link to="/" className="transition hover:text-gold-dark">Accueil</Link></li>
              <li><Link to="/services" className="transition hover:text-gold-dark">Services</Link></li>
              <li><Link to="/rendez-vous" className="transition hover:text-gold-dark">Rendez-vous</Link></li>
              <li><Link to="/blog" className="transition hover:text-gold-dark">Blog</Link></li>
            </ul>
          </div>

          <div>
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.1em] text-royal-light">Contact</p>
            <ul className="space-y-3 text-sm text-royal-soft">
              <li>contact@lionne-mental.fr</li>
              <li>Cabinet &amp; visio</li>
              <li>Île-de-France</li>
            </ul>
          </div>

          <div>
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.1em] text-royal-light">Suivre</p>
            <ul className="space-y-3 text-sm text-royal-soft">
              <li><a href="#" className="transition hover:text-gold-dark">Instagram</a></li>
              <li><a href="#" className="transition hover:text-gold-dark">LinkedIn</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-2 border-t border-royal/[0.06] pt-8 text-xs text-royal-light sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Lionne — Site en version bêta.</p>
          <p>Mentions légales · Confidentialité</p>
        </div>
      </div>
    </footer>
  )
}
