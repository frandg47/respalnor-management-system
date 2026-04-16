import { cn } from '../../lib/utils'

export function Card({ className, children }) {
  return (
    <section
      className={cn(
        'rounded-[24px] bg-[color:var(--surface-lowest)] p-5 shadow-[var(--shadow-ambient)] sm:p-6',
        className,
      )}
    >
      {children}
    </section>
  )
}
