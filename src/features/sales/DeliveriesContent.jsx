import { useMemo, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { PageHeader } from '../../components/shared/PageHeader'
import { Badge } from '../../components/ui/Badge'
import { Card } from '../../components/ui/Card'
import {
  formatCurrency,
  formatDate,
  getSaleBalance,
  getSalePaymentProgress,
} from '../../lib/utils'
import { useAppStore } from '../../store/useAppStore'
import { buildCalendarDays, statusVariant } from './salesShared'

const monthFormatter = new Intl.DateTimeFormat('es-AR', {
  month: 'long',
  year: 'numeric',
})

export function DeliveriesContent() {
  const { sales, customers, products } = useAppStore()
  const [calendarMonth, setCalendarMonth] = useState(new Date('2026-04-01T00:00:00'))
  const [selectedSaleId, setSelectedSaleId] = useState(sales[0]?.id ?? '')
  const detailRef = useRef(null)

  const calendarDays = useMemo(
    () => buildCalendarDays(calendarMonth, sales),
    [calendarMonth, sales],
  )

  const upcomingSales = [...sales].sort(
    (a, b) => new Date(a.deliveryDate) - new Date(b.deliveryDate),
  )

  const selectedSale =
    sales.find((sale) => sale.id === selectedSaleId) ?? upcomingSales[0]

  const selectDelivery = (saleId) => {
    setSelectedSaleId(saleId)
    setTimeout(() => {
      detailRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 0)
  }

  return (
    <>
      <PageHeader
        eyebrow="Agenda"
        title="Calendario de entregas"
        description="Planificación de entregas comprometidas, con estado del pedido visible y detalle al seleccionar una fecha."
      />

      <div className="grid gap-6 2xl:grid-cols-[1.1fr_0.9fr]">
        <Card>
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-[color:var(--secondary-soft)]">
                Calendario
              </p>
              <h2 className="font-display mt-2 text-2xl font-semibold text-[color:var(--primary)]">
                Entregas programadas
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                className="rounded-full bg-[color:var(--surface-low)] p-2"
                onClick={() =>
                  setCalendarMonth(
                    (current) =>
                      new Date(current.getFullYear(), current.getMonth() - 1, 1),
                  )
                }
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                className="rounded-full bg-[color:var(--surface-low)] p-2"
                onClick={() =>
                  setCalendarMonth(
                    (current) =>
                      new Date(current.getFullYear(), current.getMonth() + 1, 1),
                  )
                }
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <p className="mt-3 text-sm text-[color:var(--muted)]">
            {monthFormatter.format(calendarMonth)}
          </p>

          <div className="mt-6 grid grid-cols-7 gap-2 text-center text-xs uppercase tracking-[0.18em] text-[color:var(--secondary-soft)]">
            {['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'].map((day) => (
              <div key={day}>{day}</div>
            ))}
          </div>

          <div className="mt-3 grid grid-cols-7 gap-2">
            {calendarDays.map((day) => (
              <div
                key={day.dateKey}
                className={`min-h-32 rounded-[18px] p-2 ${
                  day.isCurrentMonth
                    ? 'bg-[color:var(--surface-low)]'
                    : 'bg-[rgb(246_243_242_/_0.45)] text-stone-400'
                }`}
              >
                <p className="text-sm font-medium">{day.dayNumber}</p>
                <div className="mt-2 space-y-1">
                  {day.deliveries.slice(0, 2).map((sale) => (
                    <button
                      key={sale.id}
                      type="button"
                      className="block w-full rounded-xl bg-white px-2 py-1.5 text-left text-[11px] font-medium text-[color:var(--primary)] shadow-sm"
                      onClick={() => selectDelivery(sale.id)}
                    >
                      <span className="block truncate">
                        {customers.find((customer) => customer.id === sale.customerId)?.name}
                      </span>
                      <span className="mt-1 inline-flex rounded-full bg-[color:var(--surface-low)] px-2 py-0.5 text-[10px] text-[color:var(--secondary)]">
                        {sale.status}
                      </span>
                    </button>
                  ))}
                  {day.deliveries.length > 2 ? (
                    <p className="px-1 text-[11px] text-[color:var(--muted)]">
                      +{day.deliveries.length - 2} más
                    </p>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        </Card>

        <div className="space-y-6">
          <div ref={detailRef} className="scroll-mt-28">
            <Card className="h-fit">
              {selectedSale ? (
                <>
                  <p className="text-xs uppercase tracking-[0.28em] text-[color:var(--secondary-soft)]">
                    Entrega seleccionada
                  </p>
                  <h2 className="font-display mt-2 text-2xl font-semibold text-[color:var(--primary)]">
                    {customers.find((item) => item.id === selectedSale.customerId)?.name}
                  </h2>

                  <div className="mt-4 flex flex-wrap gap-2">
                    <Badge variant={statusVariant(selectedSale.status)}>{selectedSale.status}</Badge>
                    <Badge>{formatDate(selectedSale.deliveryDate)}</Badge>
                  </div>

                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    <InfoTile label="Total" value={formatCurrency(selectedSale.total)} />
                    <InfoTile label="Saldo" value={formatCurrency(getSaleBalance(selectedSale))} />
                    <InfoTile label="Cobrado" value={`${getSalePaymentProgress(selectedSale)}%`} />
                    <InfoTile label="Plan" value={selectedSale.paymentPlan} />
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
                          <p className="mt-2 text-sm text-[color:var(--muted)]">
                            {item.customization?.dimensions} · {item.customization?.fabric} ·{' '}
                            {item.customization?.color}
                          </p>
                        </div>
                      )
                    })}
                  </div>
                </>
              ) : null}
            </Card>
          </div>

          <Card>
            <p className="text-xs uppercase tracking-[0.28em] text-[color:var(--secondary-soft)]">
              Próximas entregas
            </p>
            <div className="mt-4 space-y-3">
              {upcomingSales.map((sale) => (
                <button
                  key={sale.id}
                  type="button"
                  className="flex w-full items-center justify-between gap-4 rounded-[18px] bg-[color:var(--surface-low)] p-4 text-left"
                  onClick={() => selectDelivery(sale.id)}
                >
                  <div>
                    <p className="font-medium text-[color:var(--primary)]">
                      {customers.find((item) => item.id === sale.customerId)?.name}
                    </p>
                    <p className="mt-1 text-sm text-[color:var(--muted)]">
                      {formatDate(sale.deliveryDate)}
                    </p>
                  </div>
                  <Badge variant={statusVariant(sale.status)}>{sale.status}</Badge>
                </button>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </>
  )
}

function InfoTile({ label, value }) {
  return (
    <div className="rounded-[18px] bg-[color:var(--surface-low)] p-4">
      <p className="text-sm text-[color:var(--muted)]">{label}</p>
      <p className="mt-2 text-lg font-semibold text-[color:var(--primary)]">{value}</p>
    </div>
  )
}
