import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { toast } from 'sonner'
import { PageHeader } from '../../components/shared/PageHeader'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Input } from '../../components/ui/Input'
import { formatDateTime } from '../../lib/utils'
import { useAppStore } from '../../store/useAppStore'
import { CustomerFormDialog } from './CustomerFormDialog'

export function CustomersContent() {
  const { customers, addCustomer, updateCustomer } = useAppStore()
  const [search, setSearch] = useState('')
  const [dialogState, setDialogState] = useState({ open: false, customer: null })

  const filteredCustomers = useMemo(
    () =>
      customers.filter((customer) =>
        [customer.name, customer.phone, customer.email, customer.address]
          .join(' ')
          .toLowerCase()
          .includes(search.toLowerCase()),
      ),
    [customers, search],
  )

  return (
    <>
      <PageHeader
        eyebrow="Relación comercial"
        title="Clientes"
        description="Alta y consulta rápida de clientes para cotización, venta, seguimiento y futura cuenta corriente."
        action={
          <Button onClick={() => setDialogState({ open: true, customer: null })}>
            Nuevo cliente
          </Button>
        }
      />

      <Card>
        <div className="relative max-w-xl">
          <Search className="pointer-events-none absolute left-4 top-3.5 h-4 w-4 text-stone-400" />
          <Input
            className="pl-10"
            placeholder="Buscar por nombre, teléfono o email"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        <div className="mt-6 overflow-hidden rounded-[28px] border border-stone-200">
          <div className="hidden grid-cols-[1.2fr_0.9fr_1fr_1fr_120px] gap-4 bg-stone-100/80 px-5 py-4 text-xs font-semibold uppercase tracking-[0.24em] text-stone-500 md:grid">
            <span>Cliente</span>
            <span>Contacto</span>
            <span>Dirección</span>
            <span>Alta</span>
            <span>Acción</span>
          </div>
          {filteredCustomers.map((customer) => (
            <div
              key={customer.id}
              className="grid gap-4 border-t border-stone-200 bg-white px-5 py-5 md:grid-cols-[1.2fr_0.9fr_1fr_1fr_120px] md:items-center"
            >
              <div>
                <p className="font-semibold text-stone-900">{customer.name}</p>
                <p className="mt-1 text-sm text-stone-500">{customer.notes}</p>
              </div>
              <div className="text-sm text-stone-600">
                <p>{customer.phone}</p>
                <p className="mt-1">{customer.email}</p>
              </div>
              <p className="text-sm text-stone-600">{customer.address}</p>
              <div>
                <p className="text-sm text-stone-600">
                  {formatDateTime(customer.createdAt)}
                </p>
                <div className="mt-2">
                  <Badge variant="success">Activo</Badge>
                </div>
              </div>
              <Button
                variant="secondary"
                onClick={() => setDialogState({ open: true, customer })}
              >
                Editar
              </Button>
            </div>
          ))}
        </div>
      </Card>

      <CustomerFormDialog
        open={dialogState.open}
        customer={dialogState.customer}
        onClose={() => setDialogState({ open: false, customer: null })}
        onSubmit={(values) => {
          if (dialogState.customer) {
            updateCustomer(dialogState.customer.id, values)
            toast.success('Cliente actualizado')
            return
          }

          addCustomer(values)
          toast.success('Cliente agregado')
        }}
      />
    </>
  )
}
