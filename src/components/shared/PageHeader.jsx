import { Link } from 'react-router-dom'
import { Button } from '../ui/Button'

export function PageHeader({
  eyebrow,
  title,
  description,
  actionLabel,
  actionTo,
  action,
  showText = false,
}) {
  if (!showText && !actionLabel && !action) {
    return null
  }

  return (
    <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
      {showText ? (
        <div className="max-w-3xl">
          <p className="text-xs uppercase tracking-[0.32em] text-[color:var(--secondary-soft)]">
            {eyebrow}
          </p>
          <h1 className="font-display mt-3 text-4xl font-semibold tracking-tight text-[color:var(--primary)] sm:text-5xl">
            {title}
          </h1>
          <p className="mt-3 text-sm leading-7 text-[color:var(--muted)]">{description}</p>
        </div>
      ) : (
        <div />
      )}

      {actionLabel && actionTo ? (
        <Link to={actionTo}>
          <Button>{actionLabel}</Button>
        </Link>
      ) : (
        action
      )}
    </div>
  )
}
