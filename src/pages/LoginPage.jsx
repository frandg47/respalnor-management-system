import { ArrowRight, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { Input } from '../components/ui/Input'

export function LoginPage() {
  return (
    <div className="min-h-screen bg-[linear-gradient(135deg,_#161210_0%,_#30261d_40%,_#ccb092_100%)] px-4 py-10">
      <div className="mx-auto grid min-h-[calc(100vh-5rem)] max-w-6xl gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-[36px] border border-white/10 bg-white/6 p-8 text-white backdrop-blur-xl lg:p-12">
          <p className="text-xs uppercase tracking-[0.4em] text-amber-100/70">
            Respalnor
          </p>
          <h1 className="mt-6 max-w-xl font-serif text-6xl leading-none">
            Gestión comercial para un showroom que vende con criterio.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-8 text-stone-200">
            Demo enfocada en operaciones reales: catálogo, stock, clientes,
            proveedores, caja rápida y seguimiento comercial.
          </p>
        </div>

        <Card className="flex flex-col justify-center rounded-[36px] bg-[#f7f1e7] p-8 lg:p-10">
          <div className="mb-8 flex items-center gap-3">
            <div className="rounded-2xl bg-stone-950 p-3 text-white">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-stone-900">
                Acceso demo
              </p>
              <p className="text-sm text-stone-500">
                Mock auth para recorrido comercial.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <Input placeholder="Email" defaultValue="demo@respalnor.com" />
            <Input type="password" placeholder="Contraseña" defaultValue="demo1234" />
            <Link to="/dashboard">
              <Button className="w-full" size="lg">
                Ingresar a la demo
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </Card>
      </div>
    </div>
  )
}
