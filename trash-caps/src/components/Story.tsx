import { motion } from "framer-motion";
import { backImage } from "../data/products";

const points = [
  {
    title: "Mesh 3D respirant",
    text: "Panneaux latéraux micro-perforés pour évacuer la chaleur en montée.",
  },
  {
    title: "Sangle technique",
    text: "Ajustement cordon + stopper, une seule taille pour tous les tours de tête.",
  },
  {
    title: "Tissu déperlant",
    text: "Séchage rapide, résistant aux embruns de brume et à la transpiration.",
  },
  {
    title: "5-panel structuré",
    text: "Visière pré-courbée, structure légère qui garde sa forme sac à dos compressé.",
  },
];

export default function Story() {
  return (
    <section id="histoire" className="relative py-28 md:py-36 bg-(--color-ink) text-(--color-cream-light) overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 md:px-10 grid md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.85, rotate: 8 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="relative order-2 md:order-1 flex items-center justify-center"
        >
          <div className="absolute w-[80%] aspect-square rounded-full bg-(--color-sage-dark)/30 blur-[80px]" />
          <motion.img
            src={backImage}
            alt="Détail arrière casquette TRASH"
            animate={{ rotate: [-3, 3, -3] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="relative w-[75%] max-w-sm drop-shadow-[0_30px_50px_rgba(0,0,0,0.5)]"
          />
        </motion.div>

        <div className="order-1 md:order-2">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-xs uppercase tracking-[0.35em] text-(--color-sage-light) font-semibold"
          >
            Notre histoire
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-4xl md:text-5xl leading-[1.05] mt-4 mb-6"
          >
            Née sur les sentiers,
            <br />
            pensée pour durer.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-(--color-cream-light)/70 max-w-md mb-12 leading-relaxed"
          >
            TRASH est née d'un constat simple : les casquettes de running
            classiques ne tiennent pas la distance en montagne. Chaque coloris
            de notre collection reprend les teintes minérales des sommets —
            sable, mousse, granite, crépuscule — dans une construction
            unique, testée sur les GR les plus techniques.
          </motion.p>

          <div className="grid sm:grid-cols-2 gap-x-8 gap-y-8">
            {points.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.6, delay: 0.1 * i, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="w-8 h-px bg-(--color-sage-light) mb-3" />
                <h4 className="font-semibold mb-1.5">{p.title}</h4>
                <p className="text-sm text-(--color-cream-light)/60 leading-relaxed">{p.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
