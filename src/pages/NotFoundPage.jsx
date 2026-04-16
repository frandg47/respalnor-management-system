import { Link } from 'react-router-dom'
import { Button } from '../components/ui/Button'

export function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-stone-950 px-4 text-center text-white">
      <p className="text-xs uppercase tracking-[0.4em] text-amber-200/70">404</p>
      <h1 className="font-serif text-5xl">Página no encontrada</h1>
      <p className="max-w-md text-sm leading-7 text-stone-300">
        La ruta no forma parte de la demo actual. Volvé al panel principal para
        seguir recorriendo el sistema.
      </p>
      <Link to="/dashboard">
        <Button variant="secondary">Ir al dashboard</Button>
      </Link>
    </div>
  )
}
