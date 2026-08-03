import { useEffect, useRef, useState } from "react";
import graniteGreyHero from "../assets/caps/granite-grey-hero.webp";
import duskLavenderHero from "../assets/caps/dusk-lavender-hero.webp";
import { formatPrice } from "../data/products";

const SPOTLIGHT_R = 260;

type RevealLayerProps = {
  image: string;
  cursorX: number;
  cursorY: number;
};

function RevealLayer({ image, cursorX, cursorY }: RevealLayerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [maskUrl, setMaskUrl] = useState<string | null>(null);

  useEffect(() => {
    const resize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const gradient = ctx.createRadialGradient(cursorX, cursorY, 0, cursorX, cursorY, SPOTLIGHT_R);
    gradient.addColorStop(0, "rgba(255,255,255,1)");
    gradient.addColorStop(0.4, "rgba(255,255,255,1)");
    gradient.addColorStop(0.6, "rgba(255,255,255,0.75)");
    gradient.addColorStop(0.75, "rgba(255,255,255,0.4)");
    gradient.addColorStop(0.88, "rgba(255,255,255,0.12)");
    gradient.addColorStop(1, "rgba(255,255,255,0)");

    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(cursorX, cursorY, SPOTLIGHT_R, 0, Math.PI * 2);
    ctx.fill();

    setMaskUrl(canvas.toDataURL());
  }, [cursorX, cursorY]);

  return (
    <>
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" style={{ display: "none" }} />
      <div
        className="absolute inset-0 z-30 pointer-events-none"
        style={{
          backgroundColor: "var(--color-abyss)",
          backgroundImage: `url(${image})`,
          backgroundPosition: "center",
          backgroundSize: "min(60vh, 56vw) auto",
          backgroundRepeat: "no-repeat",
          maskImage: maskUrl ? `url(${maskUrl})` : undefined,
          WebkitMaskImage: maskUrl ? `url(${maskUrl})` : undefined,
          maskSize: "100% 100%",
          WebkitMaskSize: "100% 100%",
        }}
      />
    </>
  );
}

export default function Hero() {
  const [cursorPos, setCursorPos] = useState({ x: -999, y: -999 });
  const mouse = useRef({ x: -999, y: -999 });
  const smooth = useRef({ x: -999, y: -999 });
  const rafRef = useRef(0);

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
    };
    window.addEventListener("mousemove", handleMove);

    const loop = () => {
      smooth.current.x += (mouse.current.x - smooth.current.x) * 0.1;
      smooth.current.y += (mouse.current.y - smooth.current.y) * 0.1;
      setCursorPos({ x: smooth.current.x, y: smooth.current.y });
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <section
      id="top"
      className="relative w-full overflow-hidden h-screen bg-(--color-abyss)"
      style={{ height: "100dvh" }}
    >
      {/* base layer — the dim, granite-grey silhouette */}
      <div
        className="hero-zoom absolute inset-0 z-10 pointer-events-none"
        style={{
          backgroundColor: "var(--color-abyss)",
          backgroundImage: `url(${graniteGreyHero})`,
          backgroundPosition: "center",
          backgroundSize: "min(60vh, 56vw) auto",
          backgroundRepeat: "no-repeat",
          filter: "grayscale(0.5) brightness(0.5)",
        }}
      />

      {/* vignette for depth */}
      <div
        className="absolute inset-0 z-20 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 50% 42%, transparent 0%, rgba(0,0,0,0.35) 68%, rgba(0,0,0,0.7) 100%)",
        }}
      />

      {/* reveal layer — the vivid dusk-lavender colorway, unmasked only inside the cursor spotlight */}
      <RevealLayer image={duskLavenderHero} cursorX={cursorPos.x} cursorY={cursorPos.y} />

      {/* heading */}
      <div className="absolute top-[14%] left-0 right-0 z-50 flex flex-col items-center text-center px-5 pointer-events-none">
        <h1 className="text-white leading-[0.95]">
          <span
            className="hero-anim hero-reveal block font-sans italic font-light text-4xl sm:text-6xl md:text-7xl"
            style={{ letterSpacing: "-0.02em", animationDelay: "0.25s" }}
          >
            Une couleur
          </span>
          <span
            className="hero-anim hero-reveal block font-display uppercase text-4xl sm:text-6xl md:text-7xl -mt-1"
            style={{ letterSpacing: "-0.01em", animationDelay: "0.42s" }}
          >
            pour chaque sentier
          </span>
        </h1>
      </div>

      {/* bottom-left paragraph */}
      <div
        className="hero-anim hero-fade hidden sm:block absolute bottom-14 left-10 md:left-14 z-50 max-w-[260px]"
        style={{ animationDelay: "0.7s" }}
      >
        <p className="text-sm text-white/80 leading-relaxed">
          Chaque coloris TRASH naît sur le terrain : sable des sentiers calcaires, mousse des sous-bois, granite des crêtes exposées.
        </p>
      </div>

      {/* bottom-right block */}
      <div
        className="hero-anim hero-fade absolute bottom-10 sm:bottom-24 left-5 right-5 sm:left-auto sm:right-10 md:right-14 z-50 max-w-full sm:max-w-[260px] flex flex-col items-start gap-4 sm:gap-5"
        style={{ animationDelay: "0.85s" }}
      >
        <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
          Cinq panneaux techniques, mesh respirant et coloris minéraux imaginés à Chamonix. Déplacez le curseur pour voir la couleur sortir de l'ombre.
        </p>
        <div className="flex items-center gap-4">
          <a
            href="#collection"
            className="bg-(--color-clay-dark) hover:bg-(--color-clay) text-white text-sm font-medium px-7 py-3 rounded-full transition-all hover:scale-[1.03] active:scale-95 hover:shadow-lg hover:shadow-(--color-clay-dark)/30"
          >
            Voir la collection
          </a>
          <span className="text-sm text-white/70">Dès {formatPrice(24.99)}</span>
        </div>
      </div>
    </section>
  );
}
