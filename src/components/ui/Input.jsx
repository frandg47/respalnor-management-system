import { cn } from '../../lib/utils'

export function Input({ className, ...props }) {
  return (
    <input
      className={cn(
        'h-11 w-full rounded-xl bg-[color:var(--surface-low)] px-4 text-sm text-[color:var(--foreground)] outline-none transition placeholder:text-[color:var(--secondary-soft)] focus:bg-[color:var(--surface-lowest)] focus:ring-2 focus:ring-[color:var(--outline-ghost)]',
        className,
      )}
      {...props}
    />
  )
}
