import { useState, type FormEvent } from 'react'

const sessionTypes = ['Coaching individuel', 'Préparation mentale sportive', 'Atelier collectif', 'Je ne sais pas encore']

const steps = [
  "Vous remplissez le formulaire ci-contre en 2 minutes",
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
    <div className="px-6 py-16 sm:px-10 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">Rendez-vous</p>
          <h1 className="mt-4 font-display text-4xl text-royal sm:text-5xl">Réservez votre séance découverte</h1>
          <p className="mt-5 text-base leading-relaxed text-royal-soft">
            Gratuite, sans engagement, 20 minutes pour faire connaissance et voir ensemble comment vous accompagner.
          </p>
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-[1.3fr_1fr]">
          {/* FORM */}
          <div className="rounded-[2rem] border border-royal/10 bg-white p-6 shadow-[0_30px_60px_-30px_rgba(20,43,110,0.25)] sm:p-10">
            {submitted ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gold-pale">
                  <span className="text-2xl text-gold-dark">✓</span>
                </div>
                <h2 className="mt-6 font-display text-2xl text-royal">Merci, c'est envoyé !</h2>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-royal-soft">
                  Votre demande a bien été enregistrée. Nous revenons vers vous sous 48h pour convenir d'un créneau.
                  <br />
                  <span className="mt-2 block text-xs text-royal-soft/70">
                    (Site en version bêta — la prise de rendez-vous en ligne automatique arrive bientôt.)
                  </span>
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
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
                    className="rounded-xl border border-royal/15 bg-ivory px-4 py-3 text-royal outline-none transition focus:border-gold"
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
                    rows={4}
                    placeholder="Parlez-nous en quelques mots de ce qui vous amène..."
                    className="resize-none rounded-xl border border-royal/15 bg-ivory px-4 py-3 text-royal outline-none transition placeholder:text-royal-soft/50 focus:border-gold"
                  />
                </label>

                <button
                  type="submit"
                  disabled={sending}
                  className="mt-2 inline-flex items-center justify-center rounded-full bg-gradient-to-r from-gold-dark to-gold-light px-8 py-4 text-sm font-semibold uppercase tracking-[0.12em] text-white shadow-[0_14px_34px_-12px_rgba(200,151,63,0.85)] transition hover:brightness-105 disabled:opacity-60 sm:col-span-2"
                >
                  {sending ? 'Envoi en cours…' : 'Envoyer ma demande'}
                </button>
              </form>
            )}
          </div>

          {/* SIDEBAR */}
          <div className="flex flex-col gap-6">
            <div className="rounded-[2rem] border border-royal/10 bg-ivory-deep/60 p-8">
              <h3 className="font-display text-xl text-royal">Ce qui vous attend</h3>
              <ol className="mt-6 space-y-5">
                {steps.map((s, i) => (
                  <li key={s} className="flex gap-4">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gold-pale text-xs font-semibold text-gold-dark">
                      {i + 1}
                    </span>
                    <span className="text-sm leading-relaxed text-royal-soft">{s}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-[2rem] bg-gradient-to-br from-royal to-royal-soft p-8 text-white">
              <span className="text-gold-light">★★★★★</span>
              <p className="mt-4 font-display text-lg leading-snug">
                “Un premier échange qui m'a tout de suite mise en confiance.”
              </p>
              <p className="mt-4 text-sm text-white/70">Camille, coureuse trail</p>
            </div>

            <div className="rounded-[2rem] border border-royal/10 bg-white p-8 text-sm text-royal-soft">
              <p className="font-semibold text-royal">Une autre question ?</p>
              <p className="mt-2">contact@lionne-mental.fr</p>
              <p className="mt-1">Séances en cabinet &amp; visio · Île-de-France</p>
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
        className="rounded-xl border border-royal/15 bg-ivory px-4 py-3 text-royal outline-none transition focus:border-gold"
      />
    </label>
  )
}
