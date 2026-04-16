import { cn } from '../../lib/utils'

export function Textarea({ className, ...props }) {
  return (
    <textarea
      className={cn(
        'min-h-28 w-full rounded-[20px] bg-[color:var(--surface-low)] px-4 py-3 text-sm text-[color:var(--foreground)] outline-none transition placeholder:text-[color:var(--secondary-soft)] focus:bg-[color:var(--surface-lowest)] focus:ring-2 focus:ring-[color:var(--outline-ghost)]',
        className,
      )}
      {...props}
    />
  )
}
