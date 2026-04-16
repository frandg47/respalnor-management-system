import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'sonner'
import { PageHeader } from '../../components/shared/PageHeader'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Input } from '../../components/ui/Input'
import { Select } from '../../components/ui/Select'
import { paymentMethods } from '../../lib/constants'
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

export function SalesContent() {
  const { sales, customers, products, addPaymentToSale } = useAppStore()
  const [customerQuery, setCustomerQuery] = useState('')
  const [dateFrom, setDateFrom] = useState('2026-04-01')
  const [dateTo, setDateTo] = useState('2026-04-30')
  const [paymentFilter, setPaymentFilter] = useState('Todos')
  const [selectedSaleId, setSelectedSaleId] = useState(sales[0]?.id ?? '')
  const [paymentDraft, setPaymentDraft] = useState({
    amount: '',
    method: 'Transferencia',
    date: '2026-04-15',
    note: '',
  })

  const filteredSales = useMemo(
    () =>
      sales.filter((sale) => {
        const customer = customers.find((item) => item.id === sale.customerId)
        const matchesCustomer = (customer?.name ?? '')
          .toLowerCase()
          .includes(customerQuery.toLowerCase())
        const saleDate = sale.createdAt.slice(0, 10)
        const matchesDate = saleDate >= dateFrom && saleDate <= dateTo
        const paymentState = getPaymentStatusLabel(sale)
        const matchesPayment =
          paymentFilter === 'Todos' || paymentState === paymentFilter

        return matchesCustomer && matchesDate && matchesPayment
      }),
    [customerQuery, customers, dateFrom, dateTo, paymentFilter, sales],
  )

  const selectedSale =
    filteredSales.find((sale) => sale.id === selectedSaleId) ?? filteredSales[0]

  return (
    <>
      <PageHeader
        eyebrow="Ventas"
        title="Historial de ventas"
        description="Vista financiera y comercial de pedidos registrados, pagos acumulados y saldo pendiente por cobrar."
        action={
          <Link to="/sales/new">
            <Button className="text-white">Nueva venta</Button>
          </Link>
        }
      />

      <div className="grid gap-6 2xl:grid-cols-[1.05fr_0.95fr]">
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
            <Select
              value={paymentFilter}
              onChange={(event) => setPaymentFilter(event.target.value)}
            >
              <option>Todos</option>
              <option>Pago completo</option>
              <option>Pago parcial</option>
              <option>Sin pagos</option>
            </Select>
          </div>

          <div className="mt-6 space-y-4">
            {filteredSales.map((sale) => {
              const customer = customers.find((item) => item.id === sale.customerId)
              const progress = getSalePaymentProgress(sale)

              return (
                <button
                  key={sale.id}
                  type="button"
                  className="w-full rounded-[24px] bg-[color:var(--surface-lowest)] p-5 text-left shadow-[var(--shadow-ambient)] transition hover:translate-y-[-1px]"
                  onClick={() => setSelectedSaleId(sale.id)}
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="min-w-0">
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
                    <div className="text-right">
                      <Badge variant={statusVariant(sale.status)}>{sale.status}</Badge>
                      <p className="mt-3 text-lg font-semibold text-[color:var(--primary)]">
                        {formatCurrency(sale.total)}
                      </p>
                    </div>
                  </div>
                  <div className="mt-4 grid gap-3 md:grid-cols-3">
                    <Metric label="Pagado" value={formatCurrency(getSalePaidAmount(sale))} />
                    <Metric label="Saldo" value={formatCurrency(getSaleBalance(sale))} />
                    <Metric label="Cobrado" value={`${progress}%`} />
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
                Detalle de venta
              </p>
              <h2 className="font-display mt-2 text-2xl font-semibold text-[color:var(--primary)]">
                {selectedSale.id}
              </h2>

              <div className="mt-4 flex flex-wrap gap-2">
                <Badge variant="accent">
                  {customers.find((item) => item.id === selectedSale.customerId)?.name}
                </Badge>
                <Badge>{selectedSale.paymentPlan}</Badge>
                <Badge variant={statusVariant(selectedSale.status)}>{selectedSale.status}</Badge>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <InfoTile label="Total" value={formatCurrency(selectedSale.total)} />
                <InfoTile label="Pagado" value={formatCurrency(getSalePaidAmount(selectedSale))} />
                <InfoTile label="Saldo" value={formatCurrency(getSaleBalance(selectedSale))} />
                <InfoTile label="Estado de pago" value={getPaymentStatusLabel(selectedSale)} />
              </div>

              <div className="mt-6 space-y-3">
                {selectedSale.items.map((item, index) => {
                  const product = products.find((entry) => entry.id === item.productId)

                  return (
                    <div
                      key={`${selectedSale.id}-${item.productId}-${index}`}
                      className="rounded-[22px] bg-[color:var(--surface-low)] p-4"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="font-semibold text-[color:var(--primary)]">
                            {product?.name}
                          </p>
                          <p className="mt-1 text-sm text-[color:var(--muted)]">
                            {item.customization?.dimensions} · {item.customization?.fabric} ·{' '}
                            {item.customization?.color}
                          </p>
                        </div>
                        <p className="text-lg font-semibold text-[color:var(--primary)]">
                          {formatCurrency(item.quantity * item.unitPrice)}
                        </p>
                      </div>
                    </div>
                  )
                })}
              </div>

              <div className="mt-8">
                <div className="flex items-center justify-between">
                  <p className="text-xs uppercase tracking-[0.28em] text-[color:var(--secondary-soft)]">
                    Historial de pagos
                  </p>
                  <p className="text-sm text-[color:var(--muted)]">
                    {getPaymentStatusLabel(selectedSale)}
                  </p>
                </div>

                <div className="mt-4 space-y-3">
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

              <div className="mt-8 rounded-[22px] bg-[color:var(--surface-low)] p-4">
                <p className="text-sm font-semibold text-[color:var(--primary)]">
                  Registrar nuevo pago
                </p>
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
                <div className="mt-4">
                  <Button
                    onClick={() => {
                      if (!Number(paymentDraft.amount)) {
                        toast.error('Ingresá un monto válido')
                        return
                      }

                      addPaymentToSale(selectedSale.id, {
                        amount: Number(paymentDraft.amount),
                        method: paymentDraft.method,
                        date: paymentDraft.date,
                        note: paymentDraft.note,
                      })
                      setPaymentDraft((current) => ({
                        ...current,
                        amount: '',
                        note: '',
                      }))
                      toast.success('Pago registrado en la venta')
                    }}
                  >
                    Registrar pago
                  </Button>
                </div>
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

function InfoTile({ label, value }) {
  return (
    <div className="rounded-[18px] bg-[color:var(--surface-low)] p-4">
      <p className="text-sm text-[color:var(--muted)]">{label}</p>
      <p className="mt-2 text-lg font-semibold text-[color:var(--primary)]">{value}</p>
    </div>
  )
}
