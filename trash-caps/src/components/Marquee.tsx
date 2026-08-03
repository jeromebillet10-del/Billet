const words = [
  "TRAIL READY",
  "ULTRA LÉGER",
  "RESPIRANT",
  "AJUSTABLE",
  "FAIT POUR LA MONTAGNE",
];

export default function Marquee() {
  const content = (
    <span className="flex items-center gap-8 shrink-0 pr-8">
      {words.map((w) => (
        <span key={w} className="flex items-center gap-8">
          <span className="font-display text-3xl md:text-5xl uppercase text-(--color-cream)/90">
            {w}
          </span>
          <span className="text-2xl text-(--color-sage-light)">✦</span>
        </span>
      ))}
    </span>
  );

  return (
    <div className="relative bg-(--color-sage-dark) py-6 md:py-8 overflow-hidden">
      <div className="flex w-max animate-marquee">
        {content}
        {content}
      </div>
    </div>
  );
}
