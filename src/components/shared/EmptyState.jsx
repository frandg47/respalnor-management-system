import { Button } from '../ui/Button'
import { Card } from '../ui/Card'

export function EmptyState({ title, description, actionLabel, onAction }) {
  return (
    <Card className="flex flex-col items-center justify-center gap-3 py-12 text-center">
      <h3 className="text-xl font-semibold text-stone-900">{title}</h3>
      <p className="max-w-md text-sm leading-6 text-stone-600">{description}</p>
      {actionLabel ? <Button onClick={onAction}>{actionLabel}</Button> : null}
    </Card>
  )
}
