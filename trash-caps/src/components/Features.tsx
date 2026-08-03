import { motion } from "framer-motion";

const specs = [
  {
    label: "Poids",
    value: "68g",
    detail: "Plus léger qu'une paire de lacets techniques.",
  },
  {
    label: "Séchage",
    value: "< 40 min",
    detail: "Tissu ripstop déperlant à séchage express.",
  },
  {
    label: "Protection UV",
    value: "UPF 40+",
    detail: "Visière pré-courbée, ombrage optimal en crête.",
  },
  {
    label: "Ajustement",
    value: "54–62 cm",
    detail: "Cordon élastique + stopper, taille unique.",
  },
];

export default function Features() {
  return (
    <section id="technique" className="relative py-24 md:py-32 bg-(--color-cream-light)">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.7 }}
          className="font-display text-3xl md:text-4xl mb-14 md:mb-16 text-center"
        >
          Conçue pour l'effort, réglée au détail
        </motion.h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-px bg-(--color-ink)/10 rounded-3xl overflow-hidden">
          {specs.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="bg-(--color-cream-light) p-8 md:p-10"
            >
              <span className="text-xs uppercase tracking-[0.25em] text-(--color-sage-dark) font-semibold">
                {s.label}
              </span>
              <div className="font-display text-4xl md:text-5xl my-3">{s.value}</div>
              <p className="text-sm text-(--color-ink-soft) leading-relaxed">{s.detail}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
