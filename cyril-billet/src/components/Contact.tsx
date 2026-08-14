import { type FormEvent, useState } from 'react'
import { motion } from 'framer-motion'
import { Container } from './Container'

const fieldClasses =
  'w-full rounded-[var(--radius-sm)] border border-[var(--color-forest)]/18 bg-[var(--color-paper)] px-4 py-3 text-[0.95rem] text-[var(--color-forest-deep)] placeholder:text-[var(--color-stone-soft)] transition-colors duration-300 focus:border-[var(--color-forest)]/60 focus:outline-none'

const labelClasses = 'text-[0.82rem] font-medium text-[var(--color-forest-soft)]'

export function Contact() {
  const [status, setStatus] = useState<'idle' | 'sent'>('idle')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setStatus('sent')
  }

  return (
    <section id="contact" className="bg-[var(--color-ivory)] py-24 sm:py-32">
      <Container>
        <div className="grid gap-16 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <div className="flex flex-col gap-6">
            <span className="text-[0.72rem] font-medium tracking-[0.24em] uppercase text-[var(--color-sand-deep)]">
              Contact
            </span>
            <h2 className="font-serif text-[2rem] leading-[1.2] text-[var(--color-forest-deep)] sm:text-[2.5rem]">
              Parlons de vos objectifs.
            </h2>
            <p className="max-w-md text-[1.02rem] leading-[1.75] text-[var(--color-forest-soft)]">
              Que vous souhaitiez démarrer un accompagnement ou simplement poser vos questions,
              prenez le temps de m'écrire. Je reviens vers vous rapidement pour convenir d'un
              premier échange.
            </p>

            <div className="mt-4 rounded-[var(--radius-sm)] border border-dashed border-[var(--color-forest)]/20 bg-[var(--color-ivory-soft)] px-5 py-4 text-[0.88rem] leading-[1.6] text-[var(--color-stone)]">
              [Coordonnées directes à ajouter — e-mail et téléphone]
            </div>
          </div>

          <motion.form
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            onSubmit={handleSubmit}
            className="flex flex-col gap-6"
            noValidate
          >
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <label htmlFor="prenom" className={labelClasses}>
                  Prénom
                </label>
                <input id="prenom" name="prenom" type="text" required autoComplete="given-name" className={fieldClasses} />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="nom" className={labelClasses}>
                  Nom
                </label>
                <input id="nom" name="nom" type="text" required autoComplete="family-name" className={fieldClasses} />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="email" className={labelClasses}>
                  Adresse e-mail
                </label>
                <input id="email" name="email" type="email" required autoComplete="email" className={fieldClasses} />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="telephone" className={labelClasses}>
                  Téléphone
                </label>
                <input id="telephone" name="telephone" type="tel" autoComplete="tel" className={fieldClasses} />
              </div>
              <div className="flex flex-col gap-2 sm:col-span-2">
                <label htmlFor="profil" className={labelClasses}>
                  Profil / activité
                </label>
                <input
                  id="profil"
                  name="profil"
                  type="text"
                  placeholder="Discipline, niveau de pratique…"
                  className={fieldClasses}
                />
              </div>
              <div className="flex flex-col gap-2 sm:col-span-2">
                <label htmlFor="objectif" className={labelClasses}>
                  Objectif ou besoin
                </label>
                <input
                  id="objectif"
                  name="objectif"
                  type="text"
                  placeholder="Ce que vous aimeriez travailler"
                  className={fieldClasses}
                />
              </div>
              <div className="flex flex-col gap-2 sm:col-span-2">
                <label htmlFor="message" className={labelClasses}>
                  Message
                </label>
                <textarea id="message" name="message" required rows={5} className={`${fieldClasses} resize-none`} />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-5">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-[var(--radius-sm)] bg-[var(--color-forest)] px-8 py-3.5 text-[0.8rem] font-medium tracking-[0.08em] uppercase text-[var(--color-ivory)] transition-all duration-300 ease-[var(--ease-signature)] hover:bg-[var(--color-forest-deep)] hover:-translate-y-[1px] focus-visible:outline-2 focus-visible:outline-offset-4"
              >
                Envoyer ma demande
              </button>
              <span role="status" aria-live="polite" className="text-[0.88rem] text-[var(--color-forest-soft)]">
                {status === 'sent' && 'Merci, votre message a bien été envoyé.'}
              </span>
            </div>
          </motion.form>
        </div>
      </Container>
    </section>
  )
}
