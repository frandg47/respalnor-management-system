import { useState } from 'react'
import { toast } from 'sonner'
import { PageHeader } from '../../components/shared/PageHeader'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Input } from '../../components/ui/Input'
import { Select } from '../../components/ui/Select'
import { paymentMethods, saleStatuses } from '../../lib/constants'
import {
  formatCurrency,
  formatDate,
  getPaymentStatusLabel,
  getSaleBalance,
  getSalePaidAmount,
  getSalePaymentProgress,
} from '../../lib/utils'
import { useAppStore } from '../../store/useAppStore'
import { statusVariant } from './salesShared'

export function TrackingContent() {
  const { sales, customers, addPaymentToSale, updateSale } = useAppStore()
  const trackableOrders = sales.filter((sale) => sale.status !== 'Entregada')
  const [statusFilter, setStatusFilter] = useState('Todos')
  const [customerQuery, setCustomerQuery] = useState('')
  const [dateFrom, setDateFrom] = useState('2026-04-16')
  const [dateTo, setDateTo] = useState('2026-05-16')
  const [selectedSaleId, setSelectedSaleId] = useState(trackableOrders[0]?.id ?? '')
  const filteredOrders = trackableOrders.filter((sale) => {
    const customer = customers.find((item) => item.id === sale.customerId)
    const matchesStatus = statusFilter === 'Todos' || sale.status === statusFilter
    const matchesCustomer = (customer?.name ?? '')
      .toLowerCase()
      .includes(customerQuery.toLowerCase())
    const matchesDate = sale.deliveryDate >= dateFrom && sale.deliveryDate <= dateTo

    return matchesStatus && matchesCustomer && matchesDate
  })
  const selectedSale =
    filteredOrders.find((sale) => sale.id === selectedSaleId) ?? filteredOrders[0]
  const [orderDraft, setOrderDraft] = useState(() => buildOrderDraft(selectedSale))
  const [paymentDraft, setPaymentDraft] = useState({
    amount: '',
    method: 'Transferencia',
    date: '2026-04-16',
    note: '',
  })

  const selectSale = (sale) => {
    setSelectedSaleId(sale.id)
    setOrderDraft(buildOrderDraft(sale))
    setPaymentDraft((current) => ({ ...current, amount: '', note: '' }))
  }

  return (
    <>
      <PageHeader
        eyebrow="Seguimiento"
        title="Seguimiento de pedidos"
        description="Gestión operativa del pedido: cambiar estado, reprogramar entrega y registrar pagos parciales o totales."
      />

      <div className="grid gap-6 2xl:grid-cols-[0.85fr_1.15fr]">
        <Card>
          <p className="text-xs uppercase tracking-[0.28em] text-[color:var(--secondary-soft)]">
            Filtros
          </p>
          <div className="mt-4 grid gap-3">
            <Input
              placeholder="Buscar por cliente"
              value={customerQuery}
              onChange={(event) => setCustomerQuery(event.target.value)}
            />
            <div className="grid gap-3 sm:grid-cols-2">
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
            </div>
            <Select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
              <option>Todos</option>
              {saleStatuses
                .filter((status) => status !== 'Entregada')
                .map((status) => (
                  <option key={status}>{status}</option>
                ))}
            </Select>
          </div>

          <p className="mt-6 text-xs uppercase tracking-[0.28em] text-[color:var(--secondary-soft)]">
            Pedidos activos
          </p>
          <div className="mt-4 space-y-3">
            {filteredOrders.map((sale) => {
              const customer = customers.find((item) => item.id === sale.customerId)

              return (
                <button
                  key={sale.id}
                  type="button"
                  className="w-full rounded-[20px] bg-[color:var(--surface-low)] p-4 text-left transition hover:bg-[color:var(--surface-highest)]"
                  onClick={() => selectSale(sale)}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-semibold text-[color:var(--primary)]">
                        {customer?.name}
                      </p>
                      <p className="mt-1 text-sm text-[color:var(--muted)]">
                        Entrega {formatDate(sale.deliveryDate)}
                      </p>
                    </div>
                    <Badge variant={statusVariant(sale.status)}>{sale.status}</Badge>
                  </div>
                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-white">
                    <div
                      className="h-full rounded-full bg-[linear-gradient(135deg,var(--primary)_0%,var(--primary-container)_100%)]"
                      style={{ width: `${getSalePaymentProgress(sale)}%` }}
                    />
                  </div>
                </button>
              )
            })}
          </div>
        </Card>

        <Card className="h-fit">
          {selectedSale ? (
            <>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.28em] text-[color:var(--secondary-soft)]">
                    Pedido seleccionado
                  </p>
                  <h2 className="font-display mt-2 text-2xl font-semibold text-[color:var(--primary)]">
                    {customers.find((item) => item.id === selectedSale.customerId)?.name}
                  </h2>
                </div>
                <Badge variant={statusVariant(selectedSale.status)}>{selectedSale.status}</Badge>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-4">
                <InfoTile label="Total" value={formatCurrency(selectedSale.total)} />
                <InfoTile label="Pagado" value={formatCurrency(getSalePaidAmount(selectedSale))} />
                <InfoTile label="Saldo" value={formatCurrency(getSaleBalance(selectedSale))} />
                <InfoTile label="Cobrado" value={`${getSalePaymentProgress(selectedSale)}%`} />
              </div>

              <div className="mt-6 rounded-[22px] bg-[color:var(--surface-low)] p-4">
                <p className="text-sm font-semibold text-[color:var(--primary)]">
                  Estado y entrega
                </p>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  <Field label="Estado">
                    <Select
                      value={orderDraft.status}
                      onChange={(event) =>
                        setOrderDraft((current) => ({
                          ...current,
                          status: event.target.value,
                        }))
                      }
                    >
                      {saleStatuses.map((status) => (
                        <option key={status}>{status}</option>
                      ))}
                    </Select>
                  </Field>
                  <Field label="Entrega">
                    <Input
                      type="date"
                      value={orderDraft.deliveryDate}
                      onChange={(event) =>
                        setOrderDraft((current) => ({
                          ...current,
                          deliveryDate: event.target.value,
                        }))
                      }
                    />
                  </Field>
                  <Field label="Plazo">
                    <Select
                      value={orderDraft.leadTimeWeeks}
                      onChange={(event) =>
                        setOrderDraft((current) => ({
                          ...current,
                          leadTimeWeeks: event.target.value,
                        }))
                      }
                    >
                      <option value="1">1 semana</option>
                      <option value="2">2 semanas</option>
                      <option value="3">3 semanas</option>
                      <option value="4">4+ semanas</option>
                    </Select>
                  </Field>
                </div>
                <div className="mt-4 flex justify-end">
                  <Button
                    onClick={() => {
                      updateSale(selectedSale.id, {
                        status: orderDraft.status,
                        deliveryDate: orderDraft.deliveryDate,
                        leadTimeWeeks: Number(orderDraft.leadTimeWeeks),
                      })
                      toast.success('Seguimiento actualizado')
                    }}
                  >
                    Guardar seguimiento
                  </Button>
                </div>
              </div>

              <div className="mt-6 rounded-[22px] bg-[color:var(--surface-low)] p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-[color:var(--primary)]">
                      Registrar pago
                    </p>
                    <p className="mt-1 text-sm text-[color:var(--muted)]">
                      {getPaymentStatusLabel(selectedSale)} · saldo{' '}
                      {formatCurrency(getSaleBalance(selectedSale))}
                    </p>
                  </div>
                  <Button
                    variant="secondary"
                    onClick={() =>
                      setPaymentDraft((current) => ({
                        ...current,
                        amount: String(getSaleBalance(selectedSale)),
                        note: 'Cancelación de saldo',
                      }))
                    }
                  >
                    Completar pago
                  </Button>
                </div>

                <div className="mt-4 grid gap-3 lg:grid-cols-2">
                  <Input
                    type="number"
                    placeholder="Monto"
                    value={paymentDraft.amount}
                    onChange={(event) =>
                      setPaymentDraft((current) => ({
                        ...current,
                        amount: event.target.value,
                      }))
                    }
                  />
                  <Select
                    value={paymentDraft.method}
                    onChange={(event) =>
                      setPaymentDraft((current) => ({
                        ...current,
                        method: event.target.value,
                      }))
                    }
                  >
                    {paymentMethods.map((method) => (
                      <option key={method}>{method}</option>
                    ))}
                  </Select>
                  <Input
                    type="date"
                    value={paymentDraft.date}
                    onChange={(event) =>
                      setPaymentDraft((current) => ({
                        ...current,
                        date: event.target.value,
                      }))
                    }
                  />
                  <Input
                    placeholder="Nota"
                    value={paymentDraft.note}
                    onChange={(event) =>
                      setPaymentDraft((current) => ({
                        ...current,
                        note: event.target.value,
                      }))
                    }
                  />
                </div>

                <div className="mt-4 flex justify-end">
                  <Button
                    onClick={() => {
                      const amount = Number(paymentDraft.amount)

                      if (!amount || amount <= 0) {
                        toast.error('Ingresá un monto válido')
                        return
                      }

                      addPaymentToSale(selectedSale.id, {
                        amount,
                        method: paymentDraft.method,
                        date: paymentDraft.date,
                        note: paymentDraft.note,
                      })
                      setPaymentDraft((current) => ({
                        ...current,
                        amount: '',
                        note: '',
                      }))
                      toast.success('Pago registrado')
                    }}
                  >
                    Registrar pago
                  </Button>
                </div>
              </div>

              <div className="mt-6">
                <p className="text-xs uppercase tracking-[0.28em] text-[color:var(--secondary-soft)]">
                  Pagos registrados
                </p>
                <div className="mt-3 space-y-3">
                  {selectedSale.payments?.map((payment) => (
                    <div
                      key={payment.id}
                      className="flex items-center justify-between gap-4 rounded-[18px] bg-[color:var(--surface-low)] p-4"
                    >
                      <div>
                        <p className="font-medium text-[color:var(--primary)]">
                          {payment.method}
                        </p>
                        <p className="mt-1 text-sm text-[color:var(--muted)]">
                          {formatDate(payment.date)} · {payment.note || 'Pago registrado'}
                        </p>
                      </div>
                      <p className="font-semibold text-[color:var(--primary)]">
                        {formatCurrency(payment.amount)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </>
          ) : null}
        </Card>
      </div>
    </>
  )
}

function buildOrderDraft(sale) {
  return {
    status: sale?.status ?? 'Confirmado',
    deliveryDate: sale?.deliveryDate ?? '',
    leadTimeWeeks: String(sale?.leadTimeWeeks ?? 2),
  }
}

function Field({ label, children }) {
  return (
    <div>
      <label className="mb-2 block text-xs font-medium uppercase tracking-[0.18em] text-[color:var(--secondary-soft)]">
        {label}
      </label>
      {children}
    </div>
  )
}

function InfoTile({ label, value }) {
  return (
    <div className="rounded-[18px] bg-[color:var(--surface-low)] p-4">
      <p className="text-sm text-[color:var(--muted)]">{label}</p>
      <p className="mt-2 text-base font-semibold text-[color:var(--primary)]">{value}</p>
    </div>
  )
}
