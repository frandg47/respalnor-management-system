import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { PageHeader } from '../../components/shared/PageHeader'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Input } from '../../components/ui/Input'
import { Select } from '../../components/ui/Select'
import { saleStatuses } from '../../lib/constants'
import {
  formatCurrency,
  formatDate,
  getSaleBalance,
  getSalePaidAmount,
} from '../../lib/utils'
import { useAppStore } from '../../store/useAppStore'
import { statusVariant } from './salesShared'

export function OrdersContent() {
  const { sales, customers, products } = useAppStore()
  const activeOrders = sales.filter((sale) => sale.status !== 'Entregada')
  const [statusFilter, setStatusFilter] = useState('Todos')
  const [customerQuery, setCustomerQuery] = useState('')
  const [dateFrom, setDateFrom] = useState('2026-04-16')
  const [dateTo, setDateTo] = useState('2026-05-16')
  const [selectedSaleId, setSelectedSaleId] = useState(activeOrders[0]?.id ?? '')

  const filteredOrders = useMemo(
    () =>
      activeOrders.filter((sale) => {
        const customer = customers.find((item) => item.id === sale.customerId)
        const matchesStatus = statusFilter === 'Todos' || sale.status === statusFilter
        const matchesCustomer = (customer?.name ?? '')
          .toLowerCase()
          .includes(customerQuery.toLowerCase())
        const matchesDate = sale.deliveryDate >= dateFrom && sale.deliveryDate <= dateTo

        return matchesStatus && matchesCustomer && matchesDate
      }),
    [activeOrders, customers, customerQuery, dateFrom, dateTo, statusFilter],
  )

  const selectedSale =
    filteredOrders.find((sale) => sale.id === selectedSaleId) ?? filteredOrders[0]

  return (
    <>
      <PageHeader
        eyebrow="Pedidos"
        title="Pedidos activos"
        description="Vista limpia del pedido: cliente, producto solicitado, configuración, entrega y saldo."
        action={
          <Link to="/tracking">
            <Button variant="secondary">Ir a seguimiento</Button>
          </Link>
        }
      />

      <div className="grid gap-6 2xl:grid-cols-[1fr_1fr]">
        <Card>
          <div className="grid gap-3 lg:grid-cols-[1fr_180px_180px_220px]">
            <Input
              placeholder="Buscar por cliente"
              value={customerQuery}
              onChange={(event) => setCustomerQuery(event.target.value)}
            />
            <Input
              type="date"
              value={dateFrom}
              onChange={(event) => setDateFrom(event.target.value)}
            />
            <Input
              type="date"
              value={dateTo}
              onChange={(event) => setDateTo(event.target.value)}
            />
            <Select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
              <option>Todos</option>
              {saleStatuses
                .filter((status) => status !== 'Entregada')
                .map((status) => (
                  <option key={status}>{status}</option>
                ))}
            </Select>
          </div>

          <div className="mt-6 space-y-4">
            {filteredOrders.map((sale) => {
              const customer = customers.find((item) => item.id === sale.customerId)

              return (
                <button
                  key={sale.id}
                  type="button"
                  className="w-full rounded-[24px] bg-[color:var(--surface-lowest)] p-5 text-left shadow-[var(--shadow-ambient)] transition hover:translate-y-[-1px]"
                  onClick={() => setSelectedSaleId(sale.id)}
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <p className="text-xs uppercase tracking-[0.28em] text-[color:var(--secondary-soft)]">
                        {sale.id}
                      </p>
                      <h2 className="mt-2 text-xl font-semibold text-[color:var(--primary)]">
                        {customer?.name}
                      </h2>
                      <p className="mt-2 text-sm text-[color:var(--muted)]">
                        Entrega {formatDate(sale.deliveryDate)}
                      </p>
                    </div>
                    <Badge variant={statusVariant(sale.status)}>{sale.status}</Badge>
                  </div>
                  <div className="mt-4 grid gap-3 md:grid-cols-3">
                    <Metric label="Total" value={formatCurrency(sale.total)} />
                    <Metric label="Pagado" value={formatCurrency(getSalePaidAmount(sale))} />
                    <Metric label="Saldo" value={formatCurrency(getSaleBalance(sale))} />
                  </div>
                </button>
              )
            })}
          </div>
        </Card>

        <Card className="h-fit">
          {selectedSale ? (
            <>
              <p className="text-xs uppercase tracking-[0.28em] text-[color:var(--secondary-soft)]">
                Pedido seleccionado
              </p>
              <h2 className="font-display mt-2 text-2xl font-semibold text-[color:var(--primary)]">
                {customers.find((item) => item.id === selectedSale.customerId)?.name}
              </h2>

              <div className="mt-4 flex flex-wrap gap-2">
                <Badge variant={statusVariant(selectedSale.status)}>{selectedSale.status}</Badge>
                <Badge>{selectedSale.paymentPlan}</Badge>
                <Badge>{formatDate(selectedSale.deliveryDate)}</Badge>
              </div>

              <div className="mt-6 space-y-3">
                {selectedSale.items.map((item, index) => {
                  const product = products.find((entry) => entry.id === item.productId)

                  return (
                    <div
                      key={`${selectedSale.id}-${item.productId}-${index}`}
                      className="rounded-[22px] bg-[color:var(--surface-low)] p-4"
                    >
                      <p className="font-semibold text-[color:var(--primary)]">
                        {product?.name}
                      </p>
                      <div className="mt-3 grid gap-2 text-sm text-[color:var(--muted)] sm:grid-cols-2">
                        <p>Medidas: {item.customization?.dimensions}</p>
                        <p>Tela/material: {item.customization?.fabric}</p>
                        <p>Color: {item.customization?.color}</p>
                        <p>Cantidad: {item.quantity}</p>
                      </div>
                      {item.customization?.addOns?.length ? (
                        <div className="mt-3 flex flex-wrap gap-2">
                          {item.customization.addOns.map((addOn) => (
                            <Badge key={addOn}>{addOn}</Badge>
                          ))}
                        </div>
                      ) : null}
                      {item.customization?.notes ? (
                        <p className="mt-3 text-sm text-[color:var(--muted)]">
                          {item.customization.notes}
                        </p>
                      ) : null}
                    </div>
                  )
                })}
              </div>
            </>
          ) : null}
        </Card>
      </div>
    </>
  )
}

function Metric({ label, value }) {
  return (
    <div className="rounded-[18px] bg-[color:var(--surface-low)] p-3">
      <p className="text-xs uppercase tracking-[0.18em] text-[color:var(--secondary-soft)]">
        {label}
      </p>
      <p className="mt-2 text-sm font-semibold text-[color:var(--primary)]">{value}</p>
    </div>
  )
}
