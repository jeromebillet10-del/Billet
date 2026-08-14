import { motion } from 'framer-motion'
import { Container } from './Container'

const placeholderBlocks = [
  { title: 'Philosophie', note: 'Emplacement à compléter avec la philosophie d\'accompagnement de Cyril.' },
  { title: 'Parcours', note: 'Emplacement à compléter avec le parcours et l\'expérience de Cyril.' },
  { title: 'Valeurs', note: 'Emplacement à compléter avec les valeurs portées dans l\'accompagnement.' },
]

export function APropos() {
  return (
    <section id="a-propos" className="bg-[var(--color-ivory)] py-24 sm:py-32">
      <Container>
        <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex aspect-[4/5] w-full flex-col items-center justify-center gap-3 rounded-[var(--radius-md)] border border-dashed border-[var(--color-forest)]/25 bg-[var(--color-ivory-soft)] px-8 text-center">
              <span className="text-[0.7rem] font-medium tracking-[0.2em] uppercase text-[var(--color-stone)]">
                Emplacement photo
              </span>
              <span className="font-serif text-[1.1rem] text-[var(--color-forest-soft)]">
                [Photo de Cyril]
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-8"
          >
            <div className="flex flex-col gap-4">
              <span className="text-[0.72rem] font-medium tracking-[0.24em] uppercase text-[var(--color-sand-deep)]">
                À propos
              </span>
              <h2 className="font-serif text-[2rem] leading-[1.2] text-[var(--color-forest-deep)] sm:text-[2.5rem]">
                Cyril Billet
              </h2>
              <p className="rounded-[var(--radius-sm)] border border-dashed border-[var(--color-forest)]/25 bg-[var(--color-ivory-soft)] px-5 py-4 text-[0.95rem] leading-[1.7] text-[var(--color-stone)]">
                [Présentation à ajouter — quelques lignes sur qui est Cyril et sur sa manière
                d'accompagner les sportives.]
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-3">
              {placeholderBlocks.map((block) => (
                <div
                  key={block.title}
                  className="flex flex-col gap-2 border-t border-[var(--color-forest)]/12 pt-5"
                >
                  <h3 className="text-[0.95rem] font-medium text-[var(--color-forest-deep)]">
                    {block.title}
                  </h3>
                  <p className="text-[0.88rem] italic leading-[1.6] text-[var(--color-stone)]">
                    {block.note}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}
