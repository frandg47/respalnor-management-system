import { PageHeader } from '../components/shared/PageHeader'
import { Card } from '../components/ui/Card'

export function SettingsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Configuración"
        title="Base de evolución del sistema"
        description="Esta pantalla resume decisiones de demo, focos de discovery y el camino natural hacia operación real."
      />
      <Card className="grid gap-6 lg:grid-cols-3">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-stone-500">
            Demo actual
          </p>
          <h2 className="mt-3 text-xl font-semibold text-stone-900">
            Estado del producto
          </h2>
          <p className="mt-3 text-sm leading-7 text-stone-600">
            Mock auth, datos locales y flujo comercial básico para recorrer el
            valor del sistema sin fricción técnica.
          </p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-stone-500">
            Discovery pendiente
          </p>
          <h2 className="mt-3 text-xl font-semibold text-stone-900">
            Temas a validar
          </h2>
          <p className="mt-3 text-sm leading-7 text-stone-600">
            Ciclo real de pedido, anticipo, entrega, producción a medida,
            cuentas corrientes y políticas de stock.
          </p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-stone-500">
            Preparado para crecer
          </p>
          <h2 className="mt-3 text-xl font-semibold text-stone-900">
            Próxima etapa
          </h2>
          <p className="mt-3 text-sm leading-7 text-stone-600">
            Backend real, roles, auditoría de movimientos y seguimiento de
            pedidos con persistencia centralizada.
          </p>
        </div>
      </Card>
    </>
  )
}
