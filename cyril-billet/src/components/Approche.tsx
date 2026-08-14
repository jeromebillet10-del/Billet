import { motion } from 'framer-motion'
import { Container } from './Container'
import { SectionHeading } from './SectionHeading'
import { approcheThemes } from '../data/content'

export function Approche() {
  return (
    <section id="approche" className="bg-[var(--color-ivory)] py-24 sm:py-32">
      <Container>
        <div className="grid gap-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionHeading
              eyebrow="L'approche"
              title="La performance commence aussi dans la tête."
              description="La préparation mentale ne s'adresse pas uniquement aux sportives de haut niveau. Elle accompagne toute personne qui souhaite mieux se connaître, avancer avec plus de sérénité et donner le meilleur d'elle-même le moment venu."
            />
          </div>

          <ul className="flex flex-col">
            {approcheThemes.map((theme, i) => (
              <motion.li
                key={theme.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.6, delay: (i % 5) * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="flex items-baseline gap-6 border-t border-[var(--color-forest)]/10 py-6 first:border-t-0 sm:gap-10"
              >
                <span className="font-serif text-[0.95rem] text-[var(--color-sand-deep)]">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="text-[1.02rem] font-medium text-[var(--color-forest-deep)]">
                    {theme.title}
                  </h3>
                  <p className="mt-1.5 text-[0.95rem] leading-[1.65] text-[var(--color-forest-soft)]">
                    {theme.description}
                  </p>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  )
}
