import { motion, type Variants } from 'framer-motion'
import { Container } from './Container'
import { Button } from './Button'
import { HeroMark } from './HeroMark'

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] as const },
  }),
}

export function Hero() {
  return (
    <section id="accueil" className="relative flex min-h-[92vh] items-center overflow-hidden pt-24">
      <div className="pointer-events-none absolute -right-24 top-1/2 hidden w-[36rem] -translate-y-1/2 opacity-90 md:block lg:-right-10 xl:right-4">
        <HeroMark />
      </div>

      <Container className="relative">
        <div className="grid gap-10 lg:grid-cols-[1fr_auto]">
          <div className="max-w-2xl">
            <motion.p
              initial="hidden"
              animate="show"
              custom={0}
              variants={fadeUp}
              className="text-[0.78rem] font-medium tracking-[0.3em] uppercase text-[var(--color-sand-deep)]"
            >
              Cyril Billet — Préparation mentale
            </motion.p>

            <motion.h1
              initial="hidden"
              animate="show"
              custom={0.12}
              variants={fadeUp}
              className="mt-6 font-serif text-[2.6rem] leading-[1.12] text-[var(--color-forest-deep)] sm:text-[3.4rem] lg:text-[3.9rem]"
            >
              Préparer l'esprit pour mieux vivre et mieux performer.
            </motion.h1>

            <motion.p
              initial="hidden"
              animate="show"
              custom={0.24}
              variants={fadeUp}
              className="mt-7 max-w-xl text-[1.08rem] leading-[1.75] text-[var(--color-forest-soft)]"
            >
              La préparation mentale accompagne chaque sportive dans sa progression : construire sa
              confiance, affiner sa concentration et aborder plus sereinement les moments qui comptent.
              Un travail de fond, mené à votre rythme.
            </motion.p>

            <motion.div
              initial="hidden"
              animate="show"
              custom={0.36}
              variants={fadeUp}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <Button href="#accompagnement" variant="primary">
                Découvrir l'accompagnement
              </Button>
              <Button href="#contact" variant="secondary">
                Prendre contact
              </Button>
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  )
}
