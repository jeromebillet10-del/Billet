const articles = [
  {
    tag: 'Confiance en soi',
    title: 'Cinq exercices pour calmer le syndrome de l’imposteur',
    excerpt: "Des outils simples et concrets à utiliser avant une échéance importante, au travail comme en compétition.",
  },
  {
    tag: 'Sport',
    title: 'Comment aborder la compétition avec plus de sérénité',
    excerpt: "La préparation mentale au service de la performance : respiration, visualisation et routines d'avant-course.",
  },
  {
    tag: 'Vie professionnelle',
    title: "Gérer la pression sans s'épuiser",
    excerpt: 'Des repères pour tenir la distance sans sacrifier son énergie ni sa santé mentale.',
  },
  {
    tag: 'Bien-être',
    title: 'Le pouvoir de la respiration face au stress',
    excerpt: "Une technique simple, à pratiquer partout, pour reprendre le contrôle en quelques minutes.",
  },
  {
    tag: 'Confiance en soi',
    title: 'Sortir du perfectionnisme sans perdre en exigence',
    excerpt: "Comment avancer avec ambition sans se laisser paralyser par la peur de l'erreur.",
  },
  {
    tag: 'Sport',
    title: 'Fixer des objectifs qui tiennent sur la durée',
    excerpt: "La méthode pour poser des objectifs motivants, réalistes et alignés avec vos valeurs.",
  },
]

export default function Blog() {
  return (
    <div className="px-6 py-16 sm:px-10 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">Blog</p>
          <h1 className="mt-4 font-display text-4xl text-royal sm:text-5xl">Ressources &amp; inspirations</h1>
          <p className="mt-5 text-base leading-relaxed text-royal-soft">
            Des articles pour nourrir votre force mentale au quotidien. Nos premiers contenus arrivent très bientôt.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((a) => (
            <article
              key={a.title}
              className="group relative flex flex-col overflow-hidden rounded-3xl border border-royal/10 bg-white"
            >
              <div className="relative flex h-40 items-center justify-center bg-gradient-to-br from-ivory-deep to-gold-pale/60">
                <span className="font-display text-3xl text-gold-dark/70">L</span>
                <span className="absolute right-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-royal-soft shadow-sm">
                  Bientôt disponible
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <span className="text-xs font-semibold uppercase tracking-[0.15em] text-gold-dark">{a.tag}</span>
                <h2 className="mt-3 font-display text-lg leading-snug text-royal">{a.title}</h2>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-royal-soft">{a.excerpt}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-16 rounded-[2rem] border border-gold/30 bg-gold-pale/50 px-8 py-10 text-center">
          <h3 className="font-display text-2xl text-royal">Envie d'être prévenue à la sortie des articles ?</h3>
          <p className="mx-auto mt-3 max-w-md text-sm text-royal-soft">
            Le blog est en cours d'écriture. Laissez votre email pour recevoir les premiers articles dès leur publication.
          </p>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="mx-auto mt-6 flex max-w-md flex-col gap-3 sm:flex-row"
          >
            <input
              type="email"
              required
              placeholder="Votre adresse email"
              className="flex-1 rounded-full border border-royal/15 bg-white px-5 py-3 text-sm text-royal outline-none transition placeholder:text-royal-soft/50 focus:border-gold"
            />
            <button
              type="submit"
              className="rounded-full bg-gradient-to-r from-gold-dark to-gold-light px-6 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-white transition hover:brightness-105"
            >
              M'inscrire
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
