import { useState } from "react";
import { AnimatePresence, motion, useMotionValue, useTransform } from "framer-motion";
import { formatPrice, products } from "../data/products";
import { useCart } from "../context/CartContext";

export default function Collection() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const { add } = useCart();
  const product = products[index];

  const go = (next: number) => {
    setDirection(next > index ? 1 : -1);
    setIndex((next + products.length) % products.length);
  };

  const dragX = useMotionValue(0);
  const rotateFromDrag = useTransform(dragX, [-200, 200], [-12, 12]);

  const [added, setAdded] = useState(false);
  const handleAdd = () => {
    add(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  return (
    <section id="collection" className="relative py-28 md:py-36 bg-(--color-cream) overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-(--color-cream-light) to-transparent" />

      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14 md:mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-[11vw] sm:text-6xl md:text-7xl leading-[0.95] tracking-tight"
          >
            LA COLLECTION
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="text-(--color-ink-soft) max-w-xs md:text-right"
          >
            Quatre coloris, une seule structure technique. Glissez pour explorer.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 gap-10 md:gap-4 items-center">
          {/* image stage */}
          <div className="relative h-[340px] sm:h-[420px] md:h-[520px] flex items-center justify-center [perspective:1200px]">
            <div
              className="absolute inset-0 rounded-[2.5rem] opacity-70 transition-colors duration-700"
              style={{
                background: `radial-gradient(circle at 50% 55%, ${product.colorHex}33, transparent 70%)`,
              }}
            />

            <AnimatePresence mode="wait" custom={direction}>
              <motion.img
                key={product.id}
                src={product.image}
                alt={`Casquette TRASH ${product.name}`}
                custom={direction}
                drag="x"
                dragElastic={0.5}
                dragConstraints={{ left: 0, right: 0 }}
                style={{ x: dragX, rotate: rotateFromDrag }}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -80) go(index + 1);
                  else if (info.offset.x > 80) go(index - 1);
                  dragX.set(0);
                }}
                initial={{ opacity: 0, x: direction >= 0 ? 120 : -120, rotate: direction >= 0 ? 10 : -10, scale: 0.92 }}
                animate={{ opacity: 1, x: 0, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, x: direction >= 0 ? -120 : 120, rotate: direction >= 0 ? -10 : 10, scale: 0.92 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ rotate: 6, scale: 1.04 }}
                className="relative z-10 w-[85%] max-w-md cursor-grab active:cursor-grabbing drop-shadow-[0_30px_40px_rgba(32,29,23,0.22)]"
                draggable={false}
              />
            </AnimatePresence>

            <button
              onClick={() => go(index - 1)}
              aria-label="Casquette précédente"
              className="absolute left-0 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full border border-(--color-ink)/15 bg-(--color-cream-light)/70 backdrop-blur flex items-center justify-center hover:bg-(--color-ink) hover:text-(--color-cream-light) transition-colors z-20"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4"><path d="M15 6l-6 6 6 6" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </button>
            <button
              onClick={() => go(index + 1)}
              aria-label="Casquette suivante"
              className="absolute right-0 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full border border-(--color-ink)/15 bg-(--color-cream-light)/70 backdrop-blur flex items-center justify-center hover:bg-(--color-ink) hover:text-(--color-cream-light) transition-colors z-20"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4"><path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </button>
          </div>

          {/* info panel */}
          <div className="md:pl-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -18 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              >
                <span className="text-xs uppercase tracking-[0.3em] text-(--color-sage-dark) font-semibold">
                  {product.tagline}
                </span>
                <h3 className="font-display text-4xl md:text-5xl mt-3 mb-4">{product.name}</h3>
                <p className="text-(--color-ink-soft) leading-relaxed max-w-md mb-6">
                  {product.description}
                </p>

                <div className="flex items-center gap-3 mb-8">
                  {product.swatch.map((c, i) => (
                    <span
                      key={i}
                      className="w-6 h-6 rounded-full border border-(--color-ink)/10"
                      style={{ backgroundColor: c }}
                    />
                  ))}
                  <span className="text-sm text-(--color-ink-soft) ml-1">Taille unique ajustable</span>
                </div>

                <div className="flex items-center gap-6">
                  <span className="font-display text-3xl">{formatPrice(product.price)}</span>
                  <button
                    onClick={handleAdd}
                    className="relative overflow-hidden inline-flex items-center gap-2 rounded-full bg-(--color-ink) text-(--color-cream-light) px-7 py-3.5 text-sm font-semibold tracking-wide uppercase hover:bg-(--color-sage-dark) transition-colors"
                  >
                    <AnimatePresence mode="wait">
                      {added ? (
                        <motion.span
                          key="added"
                          initial={{ y: 20, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          exit={{ y: -20, opacity: 0 }}
                          className="flex items-center gap-2"
                        >
                          Ajouté ✓
                        </motion.span>
                      ) : (
                        <motion.span
                          key="add"
                          initial={{ y: 20, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          exit={{ y: -20, opacity: 0 }}
                        >
                          Ajouter au panier
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="flex items-center gap-4 mt-14">
              {products.map((p, i) => (
                <button
                  key={p.id}
                  onClick={() => go(i)}
                  aria-label={`Voir ${p.name}`}
                  className="group flex flex-col items-center gap-2"
                >
                  <span
                    className={`w-10 h-10 rounded-full border-2 transition-all ${
                      i === index ? "border-(--color-ink) scale-110" : "border-transparent"
                    }`}
                    style={{ backgroundColor: p.colorHex }}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
