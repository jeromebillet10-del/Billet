import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import Mountains from "./Mountains";
import { formatPrice, products } from "../data/products";

const heroCap = products[3]; // Dusk Lavender — most visually striking for the hero

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const capScrollRotate = useTransform(scrollYProgress, [0, 1], [0, 26]);
  const capScrollY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const capScrollScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const contentFade = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 80, damping: 18 });
  const springY = useSpring(mouseY, { stiffness: 80, damping: 18 });
  const tiltX = useTransform(springY, [-0.5, 0.5], [10, -10]);
  const tiltY = useTransform(springX, [-0.5, 0.5], [-14, 14]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const wordVariants = {
    hidden: { y: "110%" },
    show: (i: number) => ({
      y: 0,
      transition: {
        delay: 0.5 + i * 0.09,
        duration: 0.9,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
      },
    }),
  };

  const headlineWords = ["TAILLÉES", "POUR", "LA", "MONTAGNE"];

  return (
    <section
      id="top"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-gradient-to-b from-(--color-cream-light) to-(--color-cream)"
    >
      <Mountains progress={scrollYProgress} />

      {/* ambient glow */}
      <div className="absolute top-[-10%] right-[8%] w-[45vw] h-[45vw] rounded-full bg-(--color-sand)/40 blur-[100px]" />
      <div className="absolute top-[10%] left-[4%] w-[30vw] h-[30vw] rounded-full bg-(--color-lavender)/25 blur-[90px]" />

      <motion.div
        style={{ opacity: contentFade }}
        className="relative z-10 max-w-7xl mx-auto h-full px-6 md:px-10 flex flex-col justify-center"
      >
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="uppercase tracking-[0.35em] text-xs md:text-sm text-(--color-sage-dark) font-semibold mb-4"
        >
          Collection Trail — 4 coloris
        </motion.p>

        <h1 className="font-display leading-[0.92] text-[13vw] sm:text-[10vw] md:text-[7.2vw] tracking-tight overflow-hidden">
          {headlineWords.map((w, i) => (
            <span key={w} className="block overflow-hidden">
              <motion.span
                custom={i}
                variants={wordVariants}
                initial="hidden"
                animate="show"
                className="block"
              >
                {w}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.05, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 flex flex-col sm:flex-row sm:items-center gap-6 max-w-md"
        >
          <p className="text-(--color-ink-soft) text-base md:text-lg">
            Casquettes techniques 5-panel, mesh respirant et coloris minéraux.
            Conçues à Chamonix pour ceux qui ne s'arrêtent jamais au sommet.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 flex items-center gap-5"
        >
          <a
            href="#collection"
            className="inline-flex items-center gap-2 rounded-full bg-(--color-ink) text-(--color-cream-light) px-7 py-3.5 text-sm font-semibold tracking-wide uppercase hover:bg-(--color-sage-dark) transition-colors"
          >
            Découvrir la collection
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
              <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
          <span className="text-sm text-(--color-ink-soft)">À partir de {formatPrice(24.99)}</span>
        </motion.div>
      </motion.div>

      {/* rotating showcase cap */}
      <motion.div
        style={{
          rotateZ: capScrollRotate,
          y: capScrollY,
          scale: capScrollScale,
          rotateX: tiltX,
          rotateY: tiltY,
        }}
        initial={{ opacity: 0, scale: 0.6, rotate: -70 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ delay: 0.3, duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none absolute right-[-6%] bottom-[6%] sm:right-[0%] sm:bottom-[8%] md:right-[2%] w-[85vw] sm:w-[52vw] md:w-[38vw] max-w-2xl [perspective:1000px] [transform-style:preserve-3d]"
      >
        <motion.img
          src={heroCap.image}
          alt={`Casquette TRASH ${heroCap.name}`}
          animate={{ rotate: [-4, -1, -4] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="w-full h-auto drop-shadow-[0_35px_45px_rgba(32,29,23,0.25)]"
          draggable={false}
        />
      </motion.div>

      <motion.a
        href="#collection"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
        className="hidden sm:flex absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex-col items-center gap-2 text-(--color-ink-soft)"
        aria-label="Défiler vers le bas"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-10 bg-(--color-ink-soft)/60"
        />
      </motion.a>
    </section>
  );
}
