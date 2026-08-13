import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="border-t border-royal/10 bg-ivory-deep">
      <div className="mx-auto max-w-6xl px-6 py-14 sm:px-10">
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-4">
          <div>
            <span className="font-display text-xl tracking-[0.2em] text-royal">LIONNE</span>
            <p className="mt-3 max-w-[22ch] text-sm leading-relaxed text-royal-soft">
              Préparation mentale au féminin. Révélez la force qui est déjà en vous.
            </p>
          </div>

          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">Navigation</p>
            <ul className="space-y-2 text-sm text-royal-soft">
              <li><Link to="/" className="transition hover:text-gold-dark">Accueil</Link></li>
              <li><Link to="/services" className="transition hover:text-gold-dark">Services</Link></li>
              <li><Link to="/rendez-vous" className="transition hover:text-gold-dark">Rendez-vous</Link></li>
              <li><Link to="/blog" className="transition hover:text-gold-dark">Blog</Link></li>
            </ul>
          </div>

          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">Contact</p>
            <ul className="space-y-2 text-sm text-royal-soft">
              <li>contact@lionne-mental.fr</li>
              <li>Séances en cabinet &amp; visio</li>
              <li>Île-de-France</li>
            </ul>
          </div>

          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">Suivre</p>
            <ul className="space-y-2 text-sm text-royal-soft">
              <li><a href="#" className="transition hover:text-gold-dark">Instagram</a></li>
              <li><a href="#" className="transition hover:text-gold-dark">LinkedIn</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-royal/10 pt-6 text-xs text-royal-soft/70 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Lionne — Site en version bêta.</p>
          <p>Mentions légales · Confidentialité</p>
        </div>
      </div>
    </footer>
  )
}
