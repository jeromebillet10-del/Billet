import type { AnchorHTMLAttributes } from 'react'

type ButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: 'primary' | 'secondary'
}

export function Button({ variant = 'primary', className = '', children, ...props }: ButtonProps) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-[var(--radius-sm)] px-7 py-3.5 text-[0.8rem] font-medium tracking-[0.08em] uppercase transition-all duration-300 ease-[var(--ease-signature)] focus-visible:outline-2 focus-visible:outline-offset-4'

  const styles =
    variant === 'primary'
      ? 'bg-[var(--color-forest)] text-[var(--color-ivory)] hover:bg-[var(--color-forest-deep)] shadow-[var(--shadow-whisper)] hover:shadow-[var(--shadow-soft)] hover:-translate-y-[1px]'
      : 'bg-transparent text-[var(--color-forest)] border border-[var(--color-forest)]/25 hover:border-[var(--color-forest)]/60 hover:-translate-y-[1px]'

  return (
    <a className={`${base} ${styles} ${className}`} {...props}>
      {children}
    </a>
  )
}
