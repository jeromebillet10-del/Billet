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
    <div className="px-6 py-24 sm:px-10 sm:py-32">
      <div className="mx-auto max-w-5xl">
        <div className="mx-auto max-w-xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-gold-dark">Blog</p>
          <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-royal sm:text-5xl">
            Ressources &amp; inspirations
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-royal-soft">
            Des articles pour nourrir votre force mentale au quotidien. Nos premiers contenus arrivent très bientôt.
          </p>
        </div>

        <div className="mt-20 grid gap-x-12 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((a) => (
            <article key={a.title} className="border-t border-royal/10 pt-6">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium uppercase tracking-[0.08em] text-gold-dark">{a.tag}</span>
                <span className="text-xs text-royal-light">Bientôt</span>
              </div>
              <h2 className="mt-3 font-display text-lg font-semibold leading-snug text-royal">{a.title}</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-royal-soft">{a.excerpt}</p>
            </article>
          ))}
        </div>

        <div className="mt-24 border-t border-royal/10 pt-14 text-center">
          <h3 className="font-display text-2xl font-semibold tracking-tight text-royal">
            Envie d'être prévenue à la sortie des articles ?
          </h3>
          <p className="mx-auto mt-3 max-w-md text-[15px] text-royal-soft">
            Le blog est en cours d'écriture. Laissez votre email pour recevoir les premiers articles.
          </p>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
          >
            <input
              type="email"
              required
              placeholder="Votre adresse email"
              className="flex-1 border-b border-royal/15 bg-transparent px-1 py-2.5 text-sm text-royal outline-none transition placeholder:text-royal-light focus:border-gold"
            />
            <button
              type="submit"
              className="rounded-full bg-gold px-6 py-2.5 text-sm font-medium text-white transition hover:bg-gold-dark"
            >
              M'inscrire
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
