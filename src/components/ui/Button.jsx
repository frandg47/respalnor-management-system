import { cva } from 'class-variance-authority'
import { cn } from '../../lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-xl font-medium transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--outline-ghost)] disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        primary:
          'bg-[linear-gradient(135deg,var(--primary)_0%,var(--primary-container)_100%)] text-white shadow-[0_20px_40px_rgb(4_22_39_/_0.18)] hover:brightness-110',
        secondary:
          'bg-[color:var(--surface-highest)] text-[color:var(--foreground)] hover:bg-[color:var(--surface-low)]',
        ghost:
          'text-[color:var(--secondary)] hover:bg-[color:var(--surface-low)]',
      },
      size: {
        md: 'h-11 px-4 text-sm',
        sm: 'h-9 px-3 text-sm',
        lg: 'h-12 px-5 text-sm',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  },
)

export function Button({
  className,
  variant = 'primary',
  size = 'md',
  asChild = false,
  ...props
}) {
  const Component = asChild ? 'span' : 'button'

  return (
    <Component
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  )
}
