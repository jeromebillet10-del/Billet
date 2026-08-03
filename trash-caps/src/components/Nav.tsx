import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useCart } from "../context/CartContext";

const links = [
  { href: "#collection", label: "Collection" },
  { href: "#histoire", label: "Histoire" },
  { href: "#technique", label: "Technique" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const { count, open } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-500 ${
        scrolled
          ? "bg-(--color-cream)/85 backdrop-blur-md border-b border-(--color-ink)/10"
          : "bg-transparent"
      }`}
    >
      <div
        className={`max-w-7xl mx-auto px-6 md:px-10 h-18 flex items-center justify-between py-4 transition-colors duration-500 ${
          scrolled ? "text-(--color-ink)" : "text-white"
        }`}
      >
        <a href="#top" className="font-display text-2xl tracking-tight italic">
          TR<span className="text-(--color-sage-dark)">A</span>SH
        </a>

        <nav className="hidden md:flex items-center gap-10 text-sm font-medium tracking-wide uppercase">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="relative hover:text-(--color-sage-dark) transition-colors after:content-[''] after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-(--color-sage-dark) hover:after:w-full after:transition-all"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <a
            href="#collection"
            className={`hidden sm:inline-flex items-center rounded-full px-5 py-2.5 text-sm font-semibold tracking-wide uppercase transition-colors ${
              scrolled
                ? "bg-(--color-ink) text-(--color-cream-light) hover:bg-(--color-sage-dark)"
                : "bg-white text-(--color-ink) hover:bg-(--color-cream-light)"
            }`}
          >
            Boutique
          </a>
          <button
            onClick={open}
            aria-label="Panier"
            className={`relative flex items-center justify-center w-11 h-11 rounded-full border transition-colors ${
              scrolled
                ? "border-(--color-ink)/20 hover:border-(--color-ink)"
                : "border-white/30 hover:border-white"
            }`}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M6 8h12l-1 12H7L6 8Z" strokeLinejoin="round" />
              <path d="M9 8a3 3 0 0 1 6 0" strokeLinecap="round" />
            </svg>
            {count > 0 && (
              <motion.span
                key={count}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-(--color-clay-dark) text-white text-[11px] font-bold flex items-center justify-center"
              >
                {count}
              </motion.span>
            )}
          </button>
        </div>
      </div>
    </motion.header>
  );
}
