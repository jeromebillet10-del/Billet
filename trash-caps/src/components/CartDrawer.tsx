import { AnimatePresence, motion } from "framer-motion";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../data/products";

export default function CartDrawer() {
  const { isOpen, close, lines, remove, total } = useCart();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="fixed inset-0 bg-(--color-ink)/40 backdrop-blur-sm z-[60]"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-(--color-cream-light) z-[70] flex flex-col shadow-2xl"
          >
            <div className="flex items-center justify-between px-6 md:px-8 py-6 border-b border-(--color-ink)/10">
              <h3 className="font-display text-2xl">Ton panier</h3>
              <button
                onClick={close}
                aria-label="Fermer"
                className="w-9 h-9 rounded-full border border-(--color-ink)/15 flex items-center justify-center hover:bg-(--color-ink) hover:text-(--color-cream-light) transition-colors"
              >
                ✕
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 md:px-8 py-6">
              {lines.length === 0 ? (
                <p className="text-(--color-ink-soft) text-sm mt-10 text-center">
                  Ton panier est vide. Direction la collection ⛰️
                </p>
              ) : (
                <ul className="flex flex-col gap-6">
                  {lines.map((l) => (
                    <motion.li
                      key={l.product.id}
                      layout
                      initial={{ opacity: 0, x: 30 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 30 }}
                      className="flex items-center gap-4"
                    >
                      <div
                        className="w-20 h-20 rounded-2xl flex items-center justify-center shrink-0"
                        style={{ backgroundColor: `${l.product.colorHex}33` }}
                      >
                        <img src={l.product.image} alt={l.product.name} className="w-16 h-auto" />
                      </div>
                      <div className="flex-1">
                        <div className="font-semibold">{l.product.name}</div>
                        <div className="text-sm text-(--color-ink-soft)">
                          Qté {l.qty} · {formatPrice(l.product.price)}
                        </div>
                      </div>
                      <button
                        onClick={() => remove(l.product.id)}
                        className="text-xs uppercase tracking-wide text-(--color-ink-soft) hover:text-(--color-clay-dark) transition-colors"
                      >
                        Retirer
                      </button>
                    </motion.li>
                  ))}
                </ul>
              )}
            </div>

            <div className="px-6 md:px-8 py-6 border-t border-(--color-ink)/10">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm uppercase tracking-wide text-(--color-ink-soft)">Total</span>
                <span className="font-display text-2xl">{formatPrice(total)}</span>
              </div>
              <button
                disabled={lines.length === 0}
                className="w-full rounded-full bg-(--color-ink) text-(--color-cream-light) py-3.5 text-sm font-semibold tracking-wide uppercase hover:bg-(--color-sage-dark) transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Passer commande
              </button>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
