/**
 * Large abstract composition echoing the logo's two motifs — a contemplative
 * arc (the mind) and a single continuing stride line (movement) — kept
 * quiet enough to sit behind the hero copy without competing for attention.
 */
export function HeroMark() {
  return (
    <svg
      viewBox="0 0 520 520"
      className="h-full w-full"
      role="presentation"
      aria-hidden="true"
    >
      <circle cx="260" cy="260" r="210" fill="none" stroke="var(--color-forest)" strokeOpacity="0.08" strokeWidth="1" />
      <circle cx="260" cy="260" r="150" fill="none" stroke="var(--color-forest)" strokeOpacity="0.1" strokeWidth="1" />
      <path
        d="M 320 120 A 150 150 0 1 0 320 400"
        fill="none"
        stroke="var(--color-forest)"
        strokeOpacity="0.22"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M 95 360 C 180 335, 210 260, 190 190 C 175 138, 220 96, 300 92"
        fill="none"
        stroke="var(--color-sand-deep)"
        strokeOpacity="0.55"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="300" cy="92" r="4.5" fill="var(--color-sand-deep)" fillOpacity="0.7" />
      <circle cx="95" cy="360" r="3" fill="var(--color-forest)" fillOpacity="0.35" />
    </svg>
  )
}
