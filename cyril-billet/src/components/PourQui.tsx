import { motion } from 'framer-motion'
import { Container } from './Container'
import { SectionHeading } from './SectionHeading'
import { audiences } from '../data/content'

export function PourQui() {
  return (
    <section id="pour-qui" className="bg-[var(--color-forest-deep)] py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Pour qui"
          title="Un accompagnement qui s'adapte à votre parcours."
          tone="ivory"
        />

        <div className="mt-16 grid gap-px overflow-hidden rounded-[var(--radius-md)] bg-[var(--color-ivory)]/10 sm:mt-20 sm:grid-cols-2">
          {audiences.map((audience, i) => (
            <motion.div
              key={audience.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col gap-3 bg-[var(--color-forest-deep)] p-8 sm:p-10"
            >
              <span className="text-[0.7rem] font-medium tracking-[0.24em] uppercase text-[var(--color-sand)]">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="font-serif text-[1.4rem] text-[var(--color-ivory)]">{audience.title}</h3>
              <p className="text-[0.98rem] leading-[1.7] text-[var(--color-ivory-deep)]">
                {audience.description}
              </p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  )
}
