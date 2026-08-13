import { useState, type FormEvent } from 'react'

const sessionTypes = ['Coaching individuel', 'Préparation mentale sportive', 'Atelier collectif', 'Je ne sais pas encore']

const steps = [
  'Vous remplissez le formulaire ci-contre en 2 minutes',
  'Nous vous recontactons sous 48h pour fixer un créneau',
  'Un premier échange découverte, gratuit et sans engagement',
]

export default function RendezVous() {
  const [submitted, setSubmitted] = useState(false)
  const [sending, setSending] = useState(false)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSending(true)
    window.setTimeout(() => {
      setSending(false)
      setSubmitted(true)
    }, 700)
  }

  return (
    <div className="px-6 py-24 sm:px-10 sm:py-32">
      <div className="mx-auto max-w-4xl">
        <div className="mx-auto max-w-xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-gold-dark">Rendez-vous</p>
          <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-royal sm:text-5xl">
            Réservez votre séance découverte
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-royal-soft">
            Gratuite, sans engagement, 20 minutes pour faire connaissance.
          </p>
        </div>

        <div className="mt-20 grid gap-16 lg:grid-cols-[1.3fr_1fr]">
          {/* FORM */}
          <div>
            {submitted ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <h2 className="font-display text-2xl font-semibold text-royal">Merci, c'est envoyé !</h2>
                <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-royal-soft">
                  Votre demande a bien été enregistrée. Nous revenons vers vous sous 48h pour convenir d'un créneau.
                  <br />
                  <span className="mt-2 block text-xs text-royal-light">
                    (Site en version bêta — la prise de rendez-vous en ligne automatique arrive bientôt.)
                  </span>
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="grid gap-6 sm:grid-cols-2">
                <Field label="Prénom" name="firstName" required />
                <Field label="Nom" name="lastName" required />
                <Field label="Email" name="email" type="email" required className="sm:col-span-2" />
                <Field label="Téléphone" name="phone" type="tel" className="sm:col-span-2" />

                <label className="flex flex-col gap-2 text-sm text-royal sm:col-span-2">
                  Type de séance souhaitée
                  <select
                    name="sessionType"
                    required
                    defaultValue=""
                    className="border-b border-royal/15 bg-transparent py-2.5 text-royal outline-none transition focus:border-gold"
                  >
                    <option value="" disabled>
                      Choisissez une option
                    </option>
                    {sessionTypes.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-2 text-sm text-royal sm:col-span-2">
                  Votre message (facultatif)
                  <textarea
                    name="message"
                    rows={3}
                    placeholder="Parlez-nous en quelques mots de ce qui vous amène..."
                    className="resize-none border-b border-royal/15 bg-transparent py-2.5 text-royal outline-none transition placeholder:text-royal-light focus:border-gold"
                  />
                </label>

                <button
                  type="submit"
                  disabled={sending}
                  className="mt-4 inline-flex items-center justify-center rounded-full bg-gold px-8 py-3.5 text-[15px] font-medium text-white transition hover:bg-gold-dark disabled:opacity-60 sm:col-span-2 sm:w-fit"
                >
                  {sending ? 'Envoi en cours…' : 'Envoyer ma demande'}
                </button>
              </form>
            )}
          </div>

          {/* SIDEBAR */}
          <div className="flex flex-col gap-12">
            <div>
              <h3 className="font-display text-lg font-semibold text-royal">Ce qui vous attend</h3>
              <ol className="mt-6 space-y-5">
                {steps.map((s, i) => (
                  <li key={s} className="flex gap-4">
                    <span className="text-sm font-medium text-gold-dark">{String(i + 1).padStart(2, '0')}</span>
                    <span className="text-[15px] leading-relaxed text-royal-soft">{s}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="border-t border-royal/10 pt-8">
              <blockquote className="font-display text-lg leading-snug text-royal">
                “Un premier échange qui m'a tout de suite mise en confiance.”
              </blockquote>
              <p className="mt-4 text-sm text-royal-light">Camille, coureuse trail</p>
            </div>

            <div className="border-t border-royal/10 pt-8 text-sm text-royal-soft">
              <p className="font-medium text-royal">Une autre question ?</p>
              <p className="mt-2">contact@lionne-mental.fr</p>
              <p className="mt-1">Cabinet &amp; visio · Île-de-France</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function Field({
  label,
  name,
  type = 'text',
  required,
  className = '',
}: {
  label: string
  name: string
  type?: string
  required?: boolean
  className?: string
}) {
  return (
    <label className={`flex flex-col gap-2 text-sm text-royal ${className}`}>
      {label}
      {required && <span className="sr-only">(obligatoire)</span>}
      <input
        name={name}
        type={type}
        required={required}
        className="border-b border-royal/15 bg-transparent py-2.5 text-royal outline-none transition focus:border-gold"
      />
    </label>
  )
}
