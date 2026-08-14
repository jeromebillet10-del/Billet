type SectionHeadingProps = {
  eyebrow?: string
  title: string
  description?: string
  align?: 'left' | 'center'
  tone?: 'forest' | 'ivory'
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  tone = 'forest',
}: SectionHeadingProps) {
  const alignment = align === 'center' ? 'items-center text-center mx-auto' : 'items-start text-left'
  const eyebrowColor = tone === 'forest' ? 'text-[var(--color-sand-deep)]' : 'text-[var(--color-sand)]'
  const titleColor = tone === 'forest' ? 'text-[var(--color-forest-deep)]' : 'text-[var(--color-ivory)]'
  const descColor = tone === 'forest' ? 'text-[var(--color-forest-soft)]' : 'text-[var(--color-ivory-deep)]'

  return (
    <div className={`flex max-w-2xl flex-col gap-4 ${alignment}`}>
      {eyebrow && (
        <span className={`text-[0.72rem] font-medium tracking-[0.24em] uppercase ${eyebrowColor}`}>
          {eyebrow}
        </span>
      )}
      <h2 className={`font-serif text-[2rem] leading-[1.2] sm:text-[2.5rem] ${titleColor}`}>{title}</h2>
      {description && <p className={`text-[1.05rem] leading-[1.7] ${descColor}`}>{description}</p>}
    </div>
  )
}
