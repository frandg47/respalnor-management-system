import { cn } from '../../lib/utils'

const variants = {
  success: 'bg-[color:var(--surface-highest)] text-[color:var(--secondary)]',
  warning: 'bg-[color:var(--surface-highest)] text-[color:var(--secondary)]',
  neutral: 'bg-[color:var(--surface-low)] text-[color:var(--muted)]',
  danger: 'bg-[rgb(114_90_67_/_0.14)] text-[color:var(--secondary)]',
  accent: 'bg-[rgb(4_22_39_/_0.08)] text-[color:var(--primary)]',
}

export function Badge({ className, variant = 'neutral', children }) {
  return (
    <span
      className={cn(
        'inline-flex rounded-full px-3 py-1 text-xs font-semibold',
        variants[variant],
        className,
      )}
    >
      {children}
    </span>
  )
}
