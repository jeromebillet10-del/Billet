export default function Footer() {
  return (
    <footer className="bg-(--color-ink) text-(--color-cream-light)/70 py-14">
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
        <div>
          <div className="font-display text-2xl italic text-(--color-cream-light)">
            TR<span className="text-(--color-sage-light)">A</span>SH
          </div>
          <p className="text-sm mt-2 max-w-xs">
            Casquettes trail techniques. Conçues pour la montagne, portées partout ailleurs.
          </p>
        </div>

        <div className="flex flex-wrap gap-x-10 gap-y-4 text-sm uppercase tracking-wide">
          <a href="#collection" className="hover:text-(--color-cream-light) transition-colors">Collection</a>
          <a href="#histoire" className="hover:text-(--color-cream-light) transition-colors">Histoire</a>
          <a href="#technique" className="hover:text-(--color-cream-light) transition-colors">Technique</a>
          <a href="#contact" className="hover:text-(--color-cream-light) transition-colors">Contact</a>
        </div>

        <div className="flex gap-4">
          {["Instagram", "Strava", "TikTok"].map((s) => (
            <a
              key={s}
              href="#"
              className="w-10 h-10 rounded-full border border-(--color-cream-light)/20 flex items-center justify-center text-xs hover:border-(--color-cream-light)/60 transition-colors"
              aria-label={s}
            >
              {s[0]}
            </a>
          ))}
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 md:px-10 mt-10 pt-6 border-t border-(--color-cream-light)/10 text-xs flex flex-col sm:flex-row justify-between gap-2">
        <span>© {new Date().getFullYear()} TRASH. Tous droits réservés.</span>
        <span>Dessinée en montagne, expédiée partout.</span>
      </div>
    </footer>
  );
}
