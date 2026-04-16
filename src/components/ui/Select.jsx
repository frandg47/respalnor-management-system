import { cn } from '../../lib/utils'

export function Select({ className, children, ...props }) {
  return (
    <select
      className={cn(
        'h-11 w-full rounded-xl bg-[color:var(--surface-low)] px-4 text-sm text-[color:var(--foreground)] outline-none transition focus:bg-[color:var(--surface-lowest)] focus:ring-2 focus:ring-[color:var(--outline-ghost)]',
        className,
      )}
      {...props}
    >
      {children}
    </select>
  )
}
