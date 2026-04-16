import { X } from 'lucide-react'

export function Dialog({ open, title, description, children, onClose }) {
  if (!open) {
    return null
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/55 p-4">
      <div className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[28px] bg-[rgb(255_255_255_/_0.8)] p-6 shadow-[0_30px_100px_rgba(0,0,0,0.18)] backdrop-blur-xl">
        <button
          type="button"
          className="absolute right-4 top-4 rounded-full bg-[color:var(--surface-low)] p-2 text-[color:var(--muted)]"
          onClick={onClose}
        >
          <X className="h-4 w-4" />
        </button>
        <div className="max-w-xl">
          <p className="text-xs uppercase tracking-[0.28em] text-[color:var(--secondary-soft)]">
            Gestión
          </p>
          <h2 className="font-display mt-3 text-2xl font-semibold text-[color:var(--primary)]">
            {title}
          </h2>
          {description ? (
            <p className="mt-2 text-sm leading-6 text-[color:var(--muted)]">{description}</p>
          ) : null}
        </div>
        <div className="mt-6">{children}</div>
      </div>
    </div>
  )
}
