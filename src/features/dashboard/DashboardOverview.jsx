import {
  ArrowUpRight,
  Box,
  Clock3,
  ShoppingBag,
  TrendingUp,
  Users,
} from 'lucide-react'
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { Link } from 'react-router-dom'
import { PageHeader } from '../../components/shared/PageHeader'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { useAppStore } from '../../store/useAppStore'
import { formatCurrency } from '../../lib/utils'

export function DashboardOverview() {
  const { products, customers, sales, activity, salesSeries } = useAppStore()
  const today = '2026-04-15'

  const salesToday = sales
    .filter((sale) => sale.createdAt.startsWith(today))
    .reduce((sum, sale) => sum + sale.total, 0)
  const salesMonth = sales
    .filter((sale) => sale.createdAt.startsWith('2026-04'))
    .reduce((sum, sale) => sum + sale.total, 0)
  const lowStock = products.filter((product) => product.stock <= 4).length
  const pendingOrders = sales.filter((sale) => sale.status !== 'Entregada').length
  const newCustomers = customers.filter((customer) =>
    customer.createdAt.startsWith('2026-04'),
  ).length

  const stats = [
    {
      label: 'Ventas del día',
      value: formatCurrency(salesToday),
      helper: 'Operación comercial en curso',
      icon: TrendingUp,
    },
    {
      label: 'Ventas del mes',
      value: formatCurrency(salesMonth),
      helper: 'Tickets registrados en abril',
      icon: ShoppingBag,
    },
    {
      label: 'Stock bajo',
      value: `${lowStock} productos`,
      helper: 'Reposición prioritaria',
      icon: Box,
    },
    {
      label: 'Pedidos pendientes',
      value: `${pendingOrders} ventas`,
      helper: 'Por preparar o entregar',
      icon: Clock3,
    },
    {
      label: 'Clientes nuevos',
      value: `${newCustomers}`,
      helper: 'Ingresados este mes',
      icon: Users,
    },
  ]

  return (
    <>
      <PageHeader
        eyebrow="Demo inicial"
        title="Panel comercial de Respalnor"
        description="La demo prioriza visibilidad ejecutiva, velocidad operativa y una estética alineada a un showroom de muebles contemporáneo."
        showText
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-5">
        {stats.map((stat) => {
          const Icon = stat.icon

          return (
            <Card key={stat.label} className="overflow-hidden">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-medium uppercase tracking-[0.18em] text-stone-500">
                    {stat.label}
                  </p>
                  <p className="mt-3 truncate text-2xl font-semibold tracking-tight text-stone-950 xl:text-[1.65rem]">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-xs leading-5 text-stone-500">
                    {stat.helper}
                  </p>
                </div>
                <div className="shrink-0 rounded-2xl bg-stone-950 p-3 text-white">
                  <Icon className="h-4 w-4" />
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-stone-500">
                Tendencia semanal
              </p>
              <h2 className="mt-3 text-2xl font-semibold text-stone-900">
                Ventas por jornada
              </h2>
            </div>
            <Badge variant="accent">Demo con Recharts</Badge>
          </div>

          <div className="mt-6 h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={salesSeries}>
                <CartesianGrid vertical={false} stroke="#e7e0d6" />
                <XAxis dataKey="name" tickLine={false} axisLine={false} />
                <YAxis
                  tickFormatter={(value) => `${Math.round(value / 1000)}k`}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip formatter={(value) => formatCurrency(value)} />
                <Line
                  type="monotone"
                  dataKey="total"
                  stroke="#8f5d24"
                  strokeWidth={3}
                  dot={{ r: 5, fill: '#1c1917' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <div className="space-y-6">
          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-stone-500">
                  Actividad reciente
                </p>
                <h2 className="mt-3 text-2xl font-semibold text-stone-900">
                  Qué pasó hoy
                </h2>
              </div>
            </div>

            <div className="mt-6 space-y-4">
              {activity.map((item) => (
                <div
                  key={item.id}
                  className="rounded-3xl border border-stone-200 bg-stone-50/70 p-4"
                >
                  <div className="flex items-center justify-between gap-4">
                    <p className="font-semibold text-stone-900">{item.title}</p>
                    <span className="text-xs text-stone-500">{item.time}</span>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-stone-600">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <p className="text-xs uppercase tracking-[0.3em] text-stone-500">
              Accesos rápidos
            </p>
            <h2 className="mt-3 text-2xl font-semibold text-stone-900">
              Flujos clave
            </h2>

            <div className="mt-6 grid gap-3">
              {[
                { label: 'Nuevo producto', href: '/products' },
                { label: 'Alta de cliente', href: '/customers' },
                { label: 'Ver historial de ventas', href: '/sales' },
              ].map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="flex items-center justify-between rounded-3xl border border-stone-200 bg-white px-4 py-4 text-sm font-medium text-stone-700 transition hover:border-amber-300 hover:text-amber-900"
                >
                  {link.label}
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              ))}
            </div>

            <div className="mt-6">
              <Link to="/sales/new">
                <Button className="w-full">Abrir punto de venta</Button>
              </Link>
            </div>
          </Card>
        </div>
      </div>
    </>
  )
}
