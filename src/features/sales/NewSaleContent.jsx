import { useMemo, useState } from 'react'
import { CalendarDays, Plus, Trash2 } from 'lucide-react'
import { toast } from 'sonner'
import { Link, useNavigate } from 'react-router-dom'
import { PageHeader } from '../../components/shared/PageHeader'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Input } from '../../components/ui/Input'
import { Select } from '../../components/ui/Select'
import { Textarea } from '../../components/ui/Textarea'
import {
  paymentMethods,
  paymentPlans,
  productAddOns,
} from '../../lib/constants'
import { formatCurrency, formatDate } from '../../lib/utils'
import { useAppStore } from '../../store/useAppStore'

function createPayment(method = 'Efectivo') {
  return {
    id: crypto.randomUUID(),
    amount: '',
    method,
    date: '2026-04-15',
    note: '',
  }
}

export function NewSaleContent() {
  const navigate = useNavigate()
  const { customers, products, createSale } = useAppStore()
  const [customerId, setCustomerId] = useState(customers[0]?.id ?? '')
  const [selectedProductId, setSelectedProductId] = useState(products[0]?.id ?? '')
  const [quantity, setQuantity] = useState(1)
  const [dimensions, setDimensions] = useState('')
  const [fabric, setFabric] = useState('')
  const [color, setColor] = useState('')
  const [notes, setNotes] = useState('')
  const [selectedAddOns, setSelectedAddOns] = useState([])
  const [cart, setCart] = useState([])
  const [deliveryDate, setDeliveryDate] = useState('2026-04-29')
  const [leadTimeWeeks, setLeadTimeWeeks] = useState('2')
  const [paymentPlan, setPaymentPlan] = useState(paymentPlans[1])
  const [cardSurchargePercent, setCardSurchargePercent] = useState(12)
  const [payments, setPayments] = useState([createPayment('Efectivo')])

  const selectedProduct = products.find((product) => product.id === selectedProductId)

  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0),
    [cart],
  )

  const usesCard = payments.some((payment) => payment.method === 'Tarjeta')
  const surcharge =
    usesCard || paymentPlan === 'Tarjeta total'
      ? Math.round(subtotal * (Number(cardSurchargePercent) / 100))
      : 0
  const total = subtotal + surcharge
  const paidAmount = payments.reduce(
    (sum, payment) => sum + (Number(payment.amount) || 0),
    0,
  )
  const balance = Math.max(total - paidAmount, 0)

  const resetConfigurator = () => {
    setQuantity(1)
    setDimensions('')
    setFabric('')
    setColor('')
    setNotes('')
    setSelectedAddOns([])
  }

  const addConfiguredItem = () => {
    if (!selectedProduct) {
      return
    }

    setCart((current) => [
      ...current,
      {
        id: crypto.randomUUID(),
        productId: selectedProduct.id,
        productName: selectedProduct.name,
        quantity,
        unitPrice: selectedProduct.price,
        customization: {
          dimensions: dimensions || 'A definir',
          fabric: fabric || 'A definir',
          color: color || 'A definir',
          addOns: selectedAddOns,
          notes,
        },
      },
    ])

    resetConfigurator()
  }

  return (
    <>
      <PageHeader
        eyebrow="Pedidos a medida"
        title="Registrar venta con fabricación"
        description="El flujo contempla personalización del producto, fecha de entrega y pagos flexibles hasta el momento de entrega."
        action={
          <Link to="/orders">
            <Button variant="secondary">Ver seguimiento</Button>
          </Link>
        }
      />

      <div className="grid gap-6 2xl:grid-cols-[1.15fr_0.85fr]">
        <div className="space-y-6">
          <Card>
            <div className="grid gap-4 lg:grid-cols-2">
              <Field label="Cliente">
                <Select value={customerId} onChange={(event) => setCustomerId(event.target.value)}>
                  {customers.map((customer) => (
                    <option key={customer.id} value={customer.id}>
                      {customer.name}
                    </option>
                  ))}
                </Select>
              </Field>
              <Field label="Estado inicial">
                <Input value="Confirmado" readOnly />
              </Field>
            </div>
          </Card>

          <Card>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-[0.28em] text-[color:var(--secondary-soft)]">
                  Configuración del pedido
                </p>
                <h2 className="font-display mt-2 text-2xl font-semibold text-[color:var(--primary)]">
                  Producto a fabricar
                </h2>
              </div>
              <Button onClick={addConfiguredItem}>
                <Plus className="h-4 w-4" />
                Agregar al pedido
              </Button>
            </div>

            <div className="mt-6 grid gap-4 xl:grid-cols-2">
              <Field label="Producto base">
                <Select
                  value={selectedProductId}
                  onChange={(event) => setSelectedProductId(event.target.value)}
                >
                  {products.map((product) => (
                    <option key={product.id} value={product.id}>
                      {product.name}
                    </option>
                  ))}
                </Select>
              </Field>
              <Field label="Cantidad">
                <Input
                  type="number"
                  min="1"
                  value={quantity}
                  onChange={(event) => setQuantity(Math.max(1, Number(event.target.value) || 1))}
                />
              </Field>
              <Field label="Medidas solicitadas">
                <Input
                  placeholder="Ej: 240 x 95 x 86 cm"
                  value={dimensions}
                  onChange={(event) => setDimensions(event.target.value)}
                />
              </Field>
              <Field label="Tela / material">
                <Input
                  placeholder="Ej: lino antimanchas"
                  value={fabric}
                  onChange={(event) => setFabric(event.target.value)}
                />
              </Field>
              <Field label="Color">
                <Input
                  placeholder="Ej: arena, visón, gris piedra"
                  value={color}
                  onChange={(event) => setColor(event.target.value)}
                />
              </Field>
              <Field label="Precio base unitario">
                <Input value={selectedProduct ? formatCurrency(selectedProduct.price) : ''} readOnly />
              </Field>
              <div className="xl:col-span-2">
                <p className="mb-2 text-sm font-medium text-[color:var(--muted)]">
                  Agregados
                </p>
                <div className="flex flex-wrap gap-2">
                  {productAddOns.map((addOn) => {
                    const isSelected = selectedAddOns.includes(addOn)

                    return (
                      <button
                        key={addOn}
                        type="button"
                        className={`rounded-full px-3 py-2 text-sm transition ${
                          isSelected
                            ? 'bg-[color:var(--primary)] text-white'
                            : 'bg-[color:var(--surface-low)] text-[color:var(--muted)]'
                        }`}
                        onClick={() =>
                          setSelectedAddOns((current) =>
                            isSelected
                              ? current.filter((item) => item !== addOn)
                              : [...current, addOn],
                          )
                        }
                      >
                        {addOn}
                      </button>
                    )
                  })}
                </div>
              </div>
              <div className="xl:col-span-2">
                <Field label="Observaciones de fabricación">
                  <Textarea
                    placeholder="Detalle de terminaciones, particularidades del ambiente o pedido del cliente."
                    value={notes}
                    onChange={(event) => setNotes(event.target.value)}
                  />
                </Field>
              </div>
            </div>
          </Card>

          <Card>
            <div className="flex items-center gap-3">
              <CalendarDays className="h-5 w-5 text-[color:var(--secondary)]" />
              <div>
                <p className="text-xs uppercase tracking-[0.28em] text-[color:var(--secondary-soft)]">
                  Entrega
                </p>
                <h2 className="font-display mt-2 text-2xl font-semibold text-[color:var(--primary)]">
                  Agenda del pedido
                </h2>
              </div>
            </div>

            <div className="mt-6 grid gap-4 lg:grid-cols-2">
              <Field label="Fecha de entrega comprometida">
                <Input
                  type="date"
                  value={deliveryDate}
                  onChange={(event) => setDeliveryDate(event.target.value)}
                />
              </Field>
              <Field label="Plazo estimado">
                <Select
                  value={leadTimeWeeks}
                  onChange={(event) => setLeadTimeWeeks(event.target.value)}
                >
                  <option value="1">1 semana</option>
                  <option value="2">2 semanas</option>
                  <option value="3">3 semanas</option>
                  <option value="4">4+ semanas</option>
                </Select>
              </Field>
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <p className="text-xs uppercase tracking-[0.28em] text-[color:var(--secondary-soft)]">
              Pedido actual
            </p>
            <h2 className="font-display mt-2 text-2xl font-semibold text-[color:var(--primary)]">
              Resumen comercial
            </h2>

            <div className="mt-6 space-y-4">
              {cart.length ? (
                cart.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-[22px] bg-[color:var(--surface-low)] p-4"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <p className="font-semibold text-[color:var(--foreground)]">
                          {item.productName}
                        </p>
                        <p className="mt-1 text-sm text-[color:var(--muted)]">
                          {item.customization.dimensions} · {item.customization.fabric} ·{' '}
                          {item.customization.color}
                        </p>
                        {item.customization.addOns.length ? (
                          <div className="mt-2 flex flex-wrap gap-2">
                            {item.customization.addOns.map((addOn) => (
                              <Badge key={addOn}>{addOn}</Badge>
                            ))}
                          </div>
                        ) : null}
                      </div>
                      <button
                        type="button"
                        className="rounded-xl bg-[color:var(--surface-lowest)] p-2 text-[color:var(--muted)]"
                        onClick={() =>
                          setCart((current) =>
                            current.filter((entry) => entry.id !== item.id),
                          )
                        }
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    {item.customization.notes ? (
                      <p className="mt-3 text-sm text-[color:var(--muted)]">
                        {item.customization.notes}
                      </p>
                    ) : null}
                    <div className="mt-3 flex items-center justify-between text-sm">
                      <span className="text-[color:var(--muted)]">
                        {item.quantity} x {formatCurrency(item.unitPrice)}
                      </span>
                      <span className="font-semibold text-[color:var(--primary)]">
                        {formatCurrency(item.quantity * item.unitPrice)}
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="rounded-[22px] bg-[color:var(--surface-low)] px-4 py-8 text-center text-sm text-[color:var(--muted)]">
                  Todavía no agregaste productos configurados al pedido.
                </div>
              )}
            </div>
          </Card>

          <Card>
            <p className="text-xs uppercase tracking-[0.28em] text-[color:var(--secondary-soft)]">
              Pagos
            </p>
            <h2 className="font-display mt-2 text-2xl font-semibold text-[color:var(--primary)]">
              Seña y plan flexible
            </h2>

            <div className="mt-6 grid gap-4">
              <Field label="Esquema de cobro">
                <Select value={paymentPlan} onChange={(event) => setPaymentPlan(event.target.value)}>
                  {paymentPlans.map((plan) => (
                    <option key={plan}>{plan}</option>
                  ))}
                </Select>
              </Field>

              {payments.map((payment) => (
                <div
                  key={payment.id}
                  className="grid gap-3 rounded-[22px] bg-[color:var(--surface-low)] p-4"
                >
                  <div className="grid gap-3 lg:grid-cols-[1fr_1fr_1fr_auto]">
                    <Input
                      type="number"
                      placeholder="Monto"
                      value={payment.amount}
                      onChange={(event) =>
                        setPayments((current) =>
                          current.map((item) =>
                            item.id === payment.id
                              ? { ...item, amount: event.target.value }
                              : item,
                          ),
                        )
                      }
                    />
                    <Select
                      value={payment.method}
                      onChange={(event) =>
                        setPayments((current) =>
                          current.map((item) =>
                            item.id === payment.id
                              ? { ...item, method: event.target.value }
                              : item,
                          ),
                        )
                      }
                    >
                      {paymentMethods.map((method) => (
                        <option key={method}>{method}</option>
                      ))}
                    </Select>
                    <Input
                      type="date"
                      value={payment.date}
                      onChange={(event) =>
                        setPayments((current) =>
                          current.map((item) =>
                            item.id === payment.id
                              ? { ...item, date: event.target.value }
                              : item,
                          ),
                        )
                      }
                    />
                    <button
                      type="button"
                      className="rounded-xl bg-[color:var(--surface-lowest)] px-3 text-sm text-[color:var(--muted)]"
                      onClick={() =>
                        setPayments((current) =>
                          current.length > 1
                            ? current.filter((item) => item.id !== payment.id)
                            : current,
                        )
                      }
                    >
                      Quitar
                    </button>
                  </div>
                  <Input
                    placeholder="Nota del pago: seña, refuerzo, tarjeta con recargo, etc."
                    value={payment.note}
                    onChange={(event) =>
                      setPayments((current) =>
                        current.map((item) =>
                          item.id === payment.id
                            ? { ...item, note: event.target.value }
                            : item,
                        ),
                      )
                    }
                  />
                </div>
              ))}

              <div className="flex flex-wrap gap-3">
                <Button
                  variant="secondary"
                  onClick={() => setPayments((current) => [...current, createPayment()])}
                >
                  <Plus className="h-4 w-4" />
                  Agregar pago inicial
                </Button>

                {(usesCard || paymentPlan === 'Tarjeta total') ? (
                  <div className="flex items-center gap-3 rounded-[16px] bg-[color:var(--surface-low)] px-4 py-2">
                    <span className="text-sm text-[color:var(--muted)]">Recargo tarjeta %</span>
                    <Input
                      className="h-9 w-24"
                      type="number"
                      value={cardSurchargePercent}
                      onChange={(event) =>
                        setCardSurchargePercent(Number(event.target.value) || 0)
                      }
                    />
                  </div>
                ) : null}
              </div>
            </div>
          </Card>

          <Card>
            <div className="space-y-4">
              <SummaryRow label="Entrega comprometida" value={formatDate(deliveryDate)} />
              <SummaryRow label="Subtotal base" value={formatCurrency(subtotal)} />
              <SummaryRow label="Recargo tarjeta" value={formatCurrency(surcharge)} />
              <SummaryRow label="Total pedido" value={formatCurrency(total)} strong />
              <SummaryRow label="Pagado al momento" value={formatCurrency(paidAmount)} />
              <SummaryRow label="Saldo pendiente" value={formatCurrency(balance)} strong />
            </div>

            <div className="mt-6 rounded-[18px] bg-[color:var(--surface-low)] p-4">
              <div className="mb-2 flex items-center justify-between text-sm">
                <span className="text-[color:var(--muted)]">Progreso de cobro</span>
                <span className="font-semibold text-[color:var(--primary)]">
                  {total ? Math.round((paidAmount / total) * 100) : 0}%
                </span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-white">
                <div
                  className="h-full rounded-full bg-[linear-gradient(135deg,var(--primary)_0%,var(--primary-container)_100%)]"
                  style={{ width: `${total ? Math.min((paidAmount / total) * 100, 100) : 0}%` }}
                />
              </div>
            </div>

            <div className="mt-6">
              <Button
                className="w-full"
                onClick={() => {
                  if (!cart.length) {
                    toast.error('Agregá al menos un producto configurado')
                    return
                  }

                  createSale({
                    customerId,
                    items: cart.map(({ productId, quantity: itemQty, unitPrice, customization }) => ({
                      productId,
                      quantity: itemQty,
                      unitPrice,
                      customization,
                    })),
                    payments: payments
                      .filter((payment) => Number(payment.amount) > 0)
                      .map((payment) => ({
                        amount: Number(payment.amount),
                        method: payment.method,
                        date: payment.date,
                        note: payment.note,
                      })),
                    paymentPlan,
                    deliveryDate,
                    leadTimeWeeks: Number(leadTimeWeeks),
                    surcharge,
                  })
                  toast.success('Pedido registrado con seguimiento de entrega y pagos')
                  navigate('/orders')
                }}
              >
                Confirmar pedido
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </>
  )
}

function Field({ label, children }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-[color:var(--muted)]">
        {label}
      </label>
      {children}
    </div>
  )
}

function SummaryRow({ label, value, strong = false }) {
  return (
    <div className="flex items-center justify-between gap-4 text-sm">
      <span className="text-[color:var(--muted)]">{label}</span>
      <span className={strong ? 'font-semibold text-[color:var(--primary)]' : 'text-[color:var(--foreground)]'}>
        {value}
      </span>
    </div>
  )
}
