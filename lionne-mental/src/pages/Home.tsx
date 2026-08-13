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
    desc: 'Un accompagnement sur-mesure pour travailler la confiance, gérer le stress et clarifier vos objectifs.',
  },
  {
    title: 'Préparation mentale sportive',
    desc: "Des outils concrets pour aborder la compétition avec calme, régularité et une concentration à toute épreuve.",
  },
  {
    title: 'Ateliers collectifs',
    desc: 'Des temps de partage entre femmes pour apprendre, se renforcer mutuellement et sortir de l’isolement.',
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
    quote: "J'ai appris à ne plus me laisser envahir par le stress avant mes compétitions.",
    name: 'Camille',
    role: 'Coureuse trail',
  },
  {
    quote: "En quelques séances, j'ai retrouvé une confiance que je pensais avoir perdue.",
    name: 'Sarah',
    role: 'Cadre en entreprise',
  },
  {
    quote: "Un espace bienveillant où j'ai enfin pu repartir avec de vrais outils, durables.",
    name: 'Émilie',
    role: 'Entrepreneure',
  },
]

const audiences = ['Sportives de haut niveau', 'Entrepreneures', 'Cadres & dirigeantes', 'Étudiantes en études exigeantes']

function fadeUp(delay = 0) {
  return {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-80px' },
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
  }
}

export default function Home() {
  return (
    <div>
      {/* HERO */}
      <section className="px-6 pb-24 pt-28 text-center sm:px-10 sm:pb-32 sm:pt-36">
        <motion.div {...fadeUp()} className="mx-auto max-w-3xl">
          <p className="mb-6 text-xs font-medium uppercase tracking-[0.14em] text-gold-dark">
            Préparation mentale au féminin
          </p>
          <h1 className="text-balance font-display text-5xl font-semibold leading-[1.05] tracking-tight text-royal sm:text-7xl">
            Révélez la force mentale qui est <span className="text-gold-dark">déjà</span> en vous.
          </h1>
          <p className="mx-auto mt-7 max-w-xl text-lg leading-relaxed text-royal-soft">
            Un accompagnement sur-mesure pour les femmes qui veulent dépasser le doute, apprivoiser la pression et
            avancer avec confiance.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-5 sm:flex-row">
            <Link
              to="/rendez-vous"
              className="inline-flex items-center justify-center rounded-full bg-gold px-7 py-3.5 text-[15px] font-medium text-white transition hover:bg-gold-dark"
            >
              Réserver ma séance découverte
            </Link>
            <a
              href="#services"
              className="text-[15px] font-medium text-royal transition hover:text-gold-dark"
            >
              Découvrir l'accompagnement ↓
            </a>
          </div>

          <p className="mt-8 text-sm text-royal-light">4.9/5 · +200 femmes accompagnées</p>
        </motion.div>
      </section>

      {/* SOCIAL PROOF */}
      <section className="border-y border-royal/[0.06] px-6 py-6 sm:px-10">
        <p className="mx-auto max-w-4xl text-center text-sm leading-loose text-royal-light">
          {audiences.join('  ·  ')}
        </p>
      </section>

      {/* EMPATHY */}
      <section className="px-6 py-24 sm:px-10 sm:py-32">
        <div className="mx-auto max-w-5xl">
          <motion.h2
            {...fadeUp()}
            className="mx-auto max-w-2xl text-balance text-center font-display text-3xl font-semibold tracking-tight text-royal sm:text-5xl"
          >
            Ce que beaucoup de femmes ressentent, en silence
          </motion.h2>

          <div className="mt-16 grid gap-x-12 gap-y-10 sm:grid-cols-2">
            {painPoints.map((p, i) => (
              <motion.p
                key={p}
                {...fadeUp(i * 0.05)}
                className="border-t border-royal/10 pt-5 text-lg leading-relaxed text-royal-soft"
              >
                {p}
              </motion.p>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES TEASER */}
      <section id="services" className="bg-ivory-deep px-6 py-24 sm:px-10 sm:py-32">
        <div className="mx-auto max-w-5xl">
          <motion.h2
            {...fadeUp()}
            className="text-center font-display text-3xl font-semibold tracking-tight text-royal sm:text-5xl"
          >
            Trois façons de vous accompagner
          </motion.h2>

          <div className="mt-16 grid gap-14 sm:grid-cols-3 sm:gap-8">
            {services.map((s, i) => (
              <motion.div key={s.title} {...fadeUp(i * 0.1)}>
                <h3 className="font-display text-xl font-semibold text-royal">{s.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-royal-soft">{s.desc}</p>
                <Link
                  to="/services"
                  className="mt-4 inline-block text-sm font-medium text-gold-dark transition hover:text-gold"
                >
                  En savoir plus →
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="px-6 py-24 sm:px-10 sm:py-32">
        <div className="mx-auto max-w-5xl">
          <motion.h2
            {...fadeUp()}
            className="text-center font-display text-3xl font-semibold tracking-tight text-royal sm:text-5xl"
          >
            Comment se déroule l'accompagnement
          </motion.h2>

          <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <motion.div key={s.n} {...fadeUp(i * 0.08)}>
                <span className="text-sm font-medium text-gold-dark">{s.n}</span>
                <h3 className="mt-3 font-display text-lg font-semibold text-royal">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-royal-soft">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-ivory-deep px-6 py-24 sm:px-10 sm:py-32">
        <div className="mx-auto max-w-5xl">
          <motion.h2
            {...fadeUp()}
            className="text-center font-display text-3xl font-semibold tracking-tight text-royal sm:text-5xl"
          >
            Elles témoignent
          </motion.h2>

          <div className="mt-16 grid gap-12 sm:grid-cols-3">
            {testimonials.map((t, i) => (
              <motion.figure key={t.name} {...fadeUp(i * 0.1)}>
                <blockquote className="font-display text-xl leading-snug text-royal">“{t.quote}”</blockquote>
                <figcaption className="mt-5 text-sm text-royal-light">
                  {t.name} — {t.role}
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT COACH */}
      <section className="px-6 py-24 sm:px-10 sm:py-32">
        <div className="mx-auto grid max-w-5xl items-center gap-14 md:grid-cols-2">
          <motion.div {...fadeUp()}>
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-gold-dark">La fondatrice</p>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-royal sm:text-4xl">
              Une préparatrice mentale à votre écoute
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-royal-soft">
              Diplômée en psychologie du sport et certifiée en préparation mentale, j'accompagne des femmes
              sportives, entrepreneures et cadres à transformer leur relation au stress et à la performance — avec
              exigence et bienveillance.
            </p>
          </motion.div>

          <motion.div {...fadeUp(0.1)} className="grid grid-cols-2 gap-8 border-t border-royal/10 pt-8 md:border-t-0 md:border-l md:pl-14 md:pt-0">
            <div>
              <p className="font-display text-4xl font-semibold text-royal">+8</p>
              <p className="mt-1 text-sm text-royal-light">ans d'accompagnement</p>
            </div>
            <div>
              <p className="font-display text-4xl font-semibold text-royal">200+</p>
              <p className="mt-1 text-sm text-royal-light">femmes accompagnées</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-ivory-deep px-6 py-24 sm:px-10 sm:py-32">
        <div className="mx-auto max-w-2xl">
          <motion.h2
            {...fadeUp()}
            className="text-center font-display text-3xl font-semibold tracking-tight text-royal sm:text-5xl"
          >
            Questions fréquentes
          </motion.h2>
          <div className="mt-16">
            <FAQAccordion />
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-6 py-28 text-center sm:px-10 sm:py-36">
        <motion.div {...fadeUp()} className="mx-auto max-w-xl">
          <h2 className="font-display text-4xl font-semibold tracking-tight text-royal sm:text-5xl">
            Prête à passer à l'action ?
          </h2>
          <p className="mx-auto mt-5 max-w-md text-lg leading-relaxed text-royal-soft">
            Réservez votre séance découverte, gratuite et sans engagement.
          </p>
          <Link
            to="/rendez-vous"
            className="mt-9 inline-flex items-center justify-center rounded-full bg-gold px-8 py-3.5 text-[15px] font-medium text-white transition hover:bg-gold-dark"
          >
            Réserver ma séance découverte
          </Link>
        </motion.div>
      </section>
    </div>
  )
}
