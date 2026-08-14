type LogoProps = {
  className?: string
  markOnly?: boolean
  tone?: 'forest' | 'ivory'
}

/**
 * Abstract monogram distilled from the brand mark: an open "C" wrapping a
 * "B" stem, crossed by a single diagonal stride line with a focus point at
 * the intersection — the mind (C) carrying the movement (stride) through B.
 */
export function Logo({ className, markOnly = false, tone = 'forest' }: LogoProps) {
  const ink = tone === 'forest' ? 'var(--color-forest)' : 'var(--color-ivory)'
  const accent = tone === 'forest' ? 'var(--color-sand-deep)' : 'var(--color-sand)'

  return (
    <span className={`inline-flex items-center gap-3 ${className ?? ''}`}>
      <svg
        viewBox="0 0 100 100"
        className="h-9 w-9 shrink-0"
        role="img"
        aria-label="Monogramme Cyril Billet"
      >
        <path
          d="M 52 28.1 A 26 26 0 1 0 52 71.9"
          fill="none"
          stroke={ink}
          strokeWidth="5"
          strokeLinecap="round"
        />
        <line x1="52" y1="20" x2="52" y2="80" stroke={ink} strokeWidth="5" strokeLinecap="round" />
        <path d="M 52 23 A 13 13 0 0 1 52 49" fill="none" stroke={ink} strokeWidth="5" strokeLinecap="round" />
        <path d="M 52 49 A 15 15 0 0 1 52 79" fill="none" stroke={ink} strokeWidth="5" strokeLinecap="round" />
        <line x1="14" y1="74" x2="82" y2="26" stroke={accent} strokeWidth="2.25" strokeLinecap="round" />
        <circle cx="44" cy="50" r="3" fill={accent} />
      </svg>
      {!markOnly && (
        <span className="flex flex-col leading-none">
          <span
            className="font-serif text-[1.05rem] tracking-[0.14em] uppercase"
            style={{ color: ink }}
          >
            Cyril Billet
          </span>
          <span
            className="mt-1 text-[0.6rem] tracking-[0.28em] uppercase"
            style={{ color: tone === 'forest' ? 'var(--color-stone)' : 'var(--color-ivory-deep)' }}
          >
            Préparation mentale
          </span>
        </span>
      )}
    </span>
  )
}
