import { motion } from 'framer-motion'
import { Container } from './Container'
import { SectionHeading } from './SectionHeading'

const placeholders = [1, 2, 3]

export function Temoignages() {
  return (
    <section id="temoignages" className="bg-[var(--color-ivory-soft)] py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Témoignages"
          title="Ce qu'en disent les sportives accompagnées."
          align="center"
        />

        <div className="mt-16 grid gap-6 sm:mt-20 md:grid-cols-3">
          {placeholders.map((n) => (
            <motion.figure
              key={n}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, delay: n * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col gap-6 rounded-[var(--radius-md)] border border-dashed border-[var(--color-forest)]/20 bg-[var(--color-ivory)] p-8"
            >
              <span aria-hidden="true" className="font-serif text-[2.5rem] leading-none text-[var(--color-sand)]">
                "
              </span>
              <blockquote className="min-h-[4.5rem] flex-1 text-[1rem] italic leading-[1.7] text-[var(--color-forest-soft)]">
                [Témoignage à ajouter]
              </blockquote>
              <figcaption className="border-t border-[var(--color-forest)]/10 pt-4 text-[0.88rem]">
                <span className="block font-medium text-[var(--color-forest-deep)]">[Prénom]</span>
                <span className="text-[var(--color-forest-soft)]">[Profil sportif]</span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </Container>
    </section>
  )
}
