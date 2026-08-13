import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import FAQAccordion from '../components/FAQAccordion'

const painPoints = [
  'Le doute qui revient avant chaque échéance importante',
  "La pression qui prend toute la place, jusqu'à paralyser",
  "Le syndrome de l'imposteur, même après les réussites",
  'Une motivation en dents de scie, difficile à tenir dans la durée',
  "L'impression de tout donner sans jamais se sentir légitime",
  'Le besoin de repères mentaux solides, pour durer',
]

const services = [
  {
    title: 'Coaching individuel',
    desc: "Un accompagnement sur-mesure pour travailler la confiance, gérer le stress et clarifier vos objectifs, à votre rythme.",
    icon: PetalIcon,
  },
  {
    title: 'Préparation mentale sportive',
    desc: "Des outils concrets pour aborder la compétition avec calme, régularité et une concentration à toute épreuve.",
    icon: LeafIcon,
  },
  {
    title: 'Ateliers collectifs',
    desc: 'Des temps de partage entre femmes pour apprendre, se renforcer mutuellement et sortir de l’isolement.',
    icon: CircleIcon,
  },
]

const steps = [
  { n: '01', title: 'Échange découverte', desc: 'Un premier appel gratuit et sans engagement pour se rencontrer.' },
  { n: '02', title: 'Bilan & objectifs', desc: 'On clarifie ensemble où vous en êtes et où vous voulez aller.' },
  { n: '03', title: 'Séances sur-mesure', desc: 'Un accompagnement personnalisé, à votre rythme, en cabinet ou en visio.' },
  { n: '04', title: 'Autonomie durable', desc: 'Des outils que vous gardez, bien après la dernière séance.' },
]

const testimonials = [
  {
    quote:
      "J'ai appris à ne plus me laisser envahir par le stress avant mes compétitions. Un accompagnement d'une justesse rare.",
    name: 'Camille',
    role: 'Coureuse trail',
  },
  {
    quote:
      "En quelques séances, j'ai retrouvé une confiance que je pensais avoir perdue. Ça a changé ma façon d'aborder mon travail.",
    name: 'Sarah',
    role: 'Cadre en entreprise',
  },
  {
    quote:
      "Un espace bienveillant où j'ai enfin pu poser mes doutes et repartir avec de vrais outils, concrets et durables.",
    name: 'Émilie',
    role: 'Entrepreneure',
  },
]

const audiences = ['Sportives de haut niveau', 'Entrepreneures', 'Cadres & dirigeantes', 'Étudiantes en études exigeantes']

function fadeUp(delay = 0) {
  return {
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-80px' },
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
  }
}

export default function Home() {
  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden px-6 pb-20 pt-16 sm:px-10 sm:pb-28 sm:pt-24">
        <div className="pointer-events-none absolute -right-32 top-10 h-96 w-96 rounded-full bg-gradient-to-br from-gold-pale to-gold-light/40 blur-3xl sm:h-[32rem] sm:w-[32rem]" />
        <div className="pointer-events-none absolute -left-20 bottom-0 h-64 w-64 rounded-full bg-royal/5 blur-3xl" />

        <div className="relative mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-2">
          <motion.div {...fadeUp()}>
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold-pale/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
              Préparation mentale au féminin
            </p>
            <h1 className="font-display text-4xl leading-[1.1] text-royal sm:text-5xl lg:text-6xl">
              Révélez la force mentale qui est <span className="gold-underline">déjà</span> en vous.
            </h1>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-royal-soft sm:text-lg">
              Un accompagnement sur-mesure pour les femmes qui veulent dépasser le doute, apprivoiser la pression et
              avancer avec confiance — dans le sport, au travail, dans la vie.
            </p>

            <div className="mt-9 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <Link
                to="/rendez-vous"
                className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-gold-dark to-gold-light px-8 py-4 text-sm font-semibold uppercase tracking-[0.12em] text-white shadow-[0_14px_34px_-12px_rgba(200,151,63,0.85)] transition hover:brightness-105"
              >
                Réserver ma séance découverte
              </Link>
              <a
                href="#services"
                className="text-sm font-semibold text-royal underline decoration-gold decoration-2 underline-offset-4 transition hover:text-gold-dark"
              >
                Découvrir l'accompagnement
              </a>
            </div>

            <div className="mt-10 flex items-center gap-3 text-sm text-royal-soft">
              <span className="text-gold-dark tracking-tight">★★★★★</span>
              <span>4.9/5 · +200 femmes accompagnées</span>
            </div>
          </motion.div>

          <motion.div {...fadeUp(0.15)} className="relative mx-auto aspect-square w-full max-w-md">
            <div className="absolute inset-6 rounded-full border border-gold/30" />
            <div className="texture-dots absolute inset-0 rounded-full opacity-[0.15]" />
            <div className="absolute inset-[18%] animate-float rounded-full bg-gradient-to-br from-white to-ivory-deep shadow-[0_30px_60px_-20px_rgba(20,43,110,0.25)]">
              <div className="flex h-full w-full items-center justify-center">
                <span className="font-display text-6xl text-gold-dark sm:text-7xl">L</span>
              </div>
            </div>
            <div className="absolute -bottom-2 left-1/2 w-max -translate-x-1/2 rounded-full bg-white px-5 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-royal shadow-[0_10px_30px_-12px_rgba(20,43,110,0.3)]">
              Calme · Confiance · Clarté
            </div>
          </motion.div>
        </div>
      </section>

      {/* SOCIAL PROOF */}
      <section className="border-y border-royal/10 bg-ivory-deep/60 py-8">
        <div className="mx-auto max-w-6xl px-6 sm:px-10">
          <p className="mb-5 text-center text-xs font-semibold uppercase tracking-[0.2em] text-royal-soft/70">
            Un accompagnement pensé pour
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            {audiences.map((a) => (
              <span
                key={a}
                className="rounded-full border border-royal/10 bg-white px-4 py-2 text-sm text-royal-soft"
              >
                {a}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* EMPATHY */}
      <section className="px-6 py-20 sm:px-10 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <motion.div {...fadeUp()} className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">Vous reconnaissez-vous ?</p>
            <h2 className="mt-4 font-display text-3xl text-royal sm:text-4xl">
              Ce que beaucoup de femmes ressentent, en silence
            </h2>
          </motion.div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {painPoints.map((p, i) => (
              <motion.div
                key={p}
                {...fadeUp(i * 0.06)}
                className="rounded-2xl border border-royal/10 bg-white p-6 shadow-[0_18px_40px_-28px_rgba(20,43,110,0.3)]"
              >
                <p className="text-[15px] leading-relaxed text-royal-soft">{p}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES TEASER */}
      <section id="services" className="bg-ivory-deep/60 px-6 py-20 sm:px-10 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <motion.div {...fadeUp()} className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">L'accompagnement</p>
            <h2 className="mt-4 font-display text-3xl text-royal sm:text-4xl">Trois façons de vous accompagner</h2>
          </motion.div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {services.map((s, i) => (
              <motion.div
                key={s.title}
                {...fadeUp(i * 0.1)}
                className="group flex flex-col rounded-3xl border border-royal/10 bg-white p-8 transition hover:border-gold/50 hover:shadow-[0_24px_50px_-24px_rgba(200,151,63,0.4)]"
              >
                <s.icon />
                <h3 className="mt-6 font-display text-xl text-royal">{s.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-royal-soft">{s.desc}</p>
                <Link
                  to="/services"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-gold-dark transition group-hover:gap-3"
                >
                  En savoir plus <span aria-hidden>→</span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="px-6 py-20 sm:px-10 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <motion.div {...fadeUp()} className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">La méthode</p>
            <h2 className="mt-4 font-display text-3xl text-royal sm:text-4xl">Comment se déroule l'accompagnement</h2>
          </motion.div>

          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <motion.div key={s.n} {...fadeUp(i * 0.08)} className="relative">
                <span className="font-display text-4xl text-gold-light">{s.n}</span>
                <h3 className="mt-3 font-display text-lg text-royal">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-royal-soft">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-ivory-deep/60 px-6 py-20 sm:px-10 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <motion.div {...fadeUp()} className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">Elles témoignent</p>
            <h2 className="mt-4 font-display text-3xl text-royal sm:text-4xl">Des mots qui parlent d'elles-mêmes</h2>
          </motion.div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <motion.figure
                key={t.name}
                {...fadeUp(i * 0.1)}
                className="flex flex-col rounded-3xl border border-royal/10 bg-white p-8"
              >
                <span className="text-gold-dark">★★★★★</span>
                <blockquote className="mt-4 flex-1 font-display text-lg leading-snug text-royal">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-6 text-sm text-royal-soft">
                  <span className="font-semibold text-royal">{t.name}</span> — {t.role}
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT COACH */}
      <section className="px-6 py-20 sm:px-10 sm:py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-2">
          <motion.div {...fadeUp()} className="relative mx-auto aspect-[4/5] w-full max-w-sm">
            <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-br from-royal to-royal-soft" />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-display text-7xl text-gold-light">L</span>
            </div>
            <div className="absolute -bottom-5 -right-5 rounded-2xl bg-white px-5 py-4 shadow-[0_20px_40px_-20px_rgba(20,43,110,0.35)]">
              <p className="font-display text-2xl text-royal">+8 ans</p>
              <p className="text-xs text-royal-soft">d'accompagnement</p>
            </div>
          </motion.div>

          <motion.div {...fadeUp(0.1)}>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">La fondatrice</p>
            <h2 className="mt-4 font-display text-3xl text-royal sm:text-4xl">
              Une préparatrice mentale à votre écoute
            </h2>
            <p className="mt-5 text-base leading-relaxed text-royal-soft">
              Diplômée en psychologie du sport et certifiée en préparation mentale, j'accompagne depuis plusieurs
              années des femmes sportives, entrepreneures et cadres à transformer leur relation au stress et à la
              performance — avec exigence et bienveillance.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-royal-soft">
              <li className="flex items-center gap-3">
                <span className="h-1.5 w-1.5 rounded-full bg-gold" /> Certifiée en préparation mentale
              </li>
              <li className="flex items-center gap-3">
                <span className="h-1.5 w-1.5 rounded-full bg-gold" /> Spécialisée dans l'accompagnement au féminin
              </li>
              <li className="flex items-center gap-3">
                <span className="h-1.5 w-1.5 rounded-full bg-gold" /> Approche personnalisée et confidentielle
              </li>
            </ul>
          </motion.div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-ivory-deep/60 px-6 py-20 sm:px-10 sm:py-28">
        <div className="mx-auto max-w-3xl">
          <motion.div {...fadeUp()} className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">Questions fréquentes</p>
            <h2 className="mt-4 font-display text-3xl text-royal sm:text-4xl">Tout ce que vous vous demandez</h2>
          </motion.div>
          <div className="mt-12">
            <FAQAccordion />
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-6 py-20 sm:px-10 sm:py-28">
        <motion.div
          {...fadeUp()}
          className="mx-auto max-w-4xl rounded-[2.5rem] bg-gradient-to-br from-royal to-royal-soft px-8 py-16 text-center sm:px-16"
        >
          <h2 className="font-display text-3xl text-white sm:text-4xl">Prête à passer à l'action ?</h2>
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-white/75 sm:text-base">
            Réservez votre séance découverte, gratuite et sans engagement, et faites le premier pas vers plus de
            confiance et de sérénité.
          </p>
          <Link
            to="/rendez-vous"
            className="mt-8 inline-flex items-center justify-center rounded-full bg-gradient-to-r from-gold-dark to-gold-light px-8 py-4 text-sm font-semibold uppercase tracking-[0.12em] text-white shadow-[0_14px_34px_-12px_rgba(0,0,0,0.4)] transition hover:brightness-105"
          >
            Réserver ma séance découverte
          </Link>
        </motion.div>
      </section>
    </div>
  )
}

function PetalIcon() {
  return (
    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gold-pale">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#a67527" strokeWidth="1.6">
        <path d="M12 21c-5-3-8-7-8-11a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 4-3 8-8 11z" />
      </svg>
    </div>
  )
}

function LeafIcon() {
  return (
    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gold-pale">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#a67527" strokeWidth="1.6">
        <path d="M4 20c8 0 16-6 16-16C11 4 4 12 4 20Z" />
        <path d="M4 20c3-6 7-10 13-13" />
      </svg>
    </div>
  )
}

function CircleIcon() {
  return (
    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gold-pale">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#a67527" strokeWidth="1.6">
        <circle cx="8" cy="12" r="5" />
        <circle cx="16" cy="12" r="5" />
      </svg>
    </div>
  )
}
