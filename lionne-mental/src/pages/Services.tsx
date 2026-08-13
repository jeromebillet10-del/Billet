import { Link } from 'react-router-dom'

export default function Services() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-white">
      <Link
        to="/"
        className="absolute left-6 top-6 text-sm text-royal-soft/50 transition hover:text-gold-dark sm:left-10 sm:top-8"
      >
        ← Retour
      </Link>
      <p className="font-display text-4xl font-medium tracking-tight text-royal sm:text-5xl">Bêta</p>
    </div>
  )
}
