import { motion } from 'framer-motion'
import { Container } from './Container'
import { SectionHeading } from './SectionHeading'
import { methodeSteps } from '../data/content'

export function Methode() {
  return (
    <section id="accompagnement" className="bg-[var(--color-ivory-soft)] py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="La méthode"
          title="Un accompagnement construit autour de vous."
          align="left"
        />

        <div className="relative mt-16 grid gap-x-8 gap-y-14 sm:mt-20 md:grid-cols-2 lg:grid-cols-4">
          <div className="pointer-events-none absolute left-0 right-0 top-[1.35rem] hidden h-px bg-[var(--color-forest)]/12 lg:block" />

          {methodeSteps.map((step, i) => (
            <motion.div
              key={step.index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.65, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex flex-col gap-4"
            >
              <div className="relative flex items-center">
                <span className="relative z-10 flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-forest)]/20 bg-[var(--color-ivory-soft)] font-serif text-[0.95rem] text-[var(--color-forest)]">
                  {step.index}
                </span>
              </div>
              <h3 className="font-serif text-[1.35rem] text-[var(--color-forest-deep)]">{step.title}</h3>
              <p className="text-[0.98rem] leading-[1.7] text-[var(--color-forest-soft)]">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  )
}
