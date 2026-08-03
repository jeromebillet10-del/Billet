import { useState } from "react";
import { motion } from "framer-motion";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSent(true);
  };

  return (
    <section id="contact" className="relative py-28 md:py-36 bg-(--color-sand) overflow-hidden">
      <svg
        className="absolute bottom-0 left-0 w-full h-40 md:h-56 opacity-30"
        viewBox="0 0 1440 240"
        preserveAspectRatio="none"
      >
        <path
          d="M0 200 L160 100 L280 160 L440 40 L560 150 L700 20 L840 140 L960 70 L1100 160 L1260 80 L1440 150 L1440 240 L0 240 Z"
          fill="var(--color-ink)"
        />
      </svg>

      <div className="relative max-w-3xl mx-auto px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-[11vw] sm:text-6xl md:text-7xl leading-[0.95] tracking-tight mb-6"
        >
          REJOINS LA MEUTE
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="text-(--color-ink)/70 mb-10 max-w-md mx-auto"
        >
          Accès prioritaire aux drops limités, -10% sur ta première commande.
        </motion.p>

        <motion.form
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.25 }}
          onSubmit={handleSubmit}
          className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto mb-6"
        >
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="ton@email.com"
            className="flex-1 rounded-full bg-(--color-cream-light) border border-(--color-ink)/15 px-6 py-3.5 text-sm outline-none focus:border-(--color-ink) transition-colors"
          />
          <button
            type="submit"
            className="rounded-full bg-(--color-ink) text-(--color-cream-light) px-7 py-3.5 text-sm font-semibold tracking-wide uppercase hover:bg-(--color-sage-dark) transition-colors whitespace-nowrap"
          >
            {sent ? "Merci ✓" : "S'inscrire"}
          </button>
        </motion.form>

        <motion.a
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.35 }}
          href="#collection"
          className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wide underline underline-offset-4 decoration-(--color-ink)/40 hover:decoration-(--color-ink)"
        >
          Ou passe directement à la boutique →
        </motion.a>
      </div>
    </section>
  );
}
