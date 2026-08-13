import { useState } from 'react'

const faqs = [
  {
    q: 'Faut-il être sportive de haut niveau pour vous consulter ?',
    a: "Pas du tout. L'accompagnement s'adresse à toute femme qui souhaite renforcer sa confiance, gérer la pression ou dépasser le doute — dans le sport, au travail, dans les études ou la vie personnelle.",
  },
  {
    q: 'Combien de séances sont nécessaires ?',
    a: "Cela dépend de vos objectifs. La plupart des accompagnements durent entre 4 et 10 séances, avec un point d'étape régulier pour ajuster le rythme ensemble.",
  },
  {
    q: 'Les séances ont-elles lieu en cabinet ou en visio ?',
    a: 'Les deux sont possibles. Vous choisissez la formule qui vous convient le mieux lors de la prise de rendez-vous.',
  },
  {
    q: 'Est-ce confidentiel ?',
    a: 'Oui, entièrement. Chaque échange est couvert par la confidentialité professionnelle, comme dans tout accompagnement individuel.',
  },
  {
    q: 'Comment se déroule la première séance ?',
    a: "La séance découverte permet de faire connaissance, de clarifier vos objectifs et de définir ensemble si l'accompagnement vous correspond — sans engagement.",
  },
]

export default function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <div className="divide-y divide-royal/10 border-y border-royal/10">
      {faqs.map((faq, i) => {
        const isOpen = openIndex === i
        return (
          <div key={faq.q}>
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-6 py-5 text-left"
            >
              <span className="font-display text-lg text-royal sm:text-xl">{faq.q}</span>
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gold/50 text-gold-dark transition-transform duration-300 ${
                  isOpen ? 'rotate-45' : ''
                }`}
              >
                +
              </span>
            </button>
            <div
              className={`grid overflow-hidden transition-all duration-300 ease-out ${
                isOpen ? 'grid-rows-[1fr] pb-6 opacity-100' : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <p className="min-h-0 max-w-2xl text-sm leading-relaxed text-royal-soft sm:text-base">{faq.a}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
