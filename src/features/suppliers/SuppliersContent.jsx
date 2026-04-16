import { useState } from 'react'
import { toast } from 'sonner'
import { PageHeader } from '../../components/shared/PageHeader'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Badge } from '../../components/ui/Badge'
import { Input } from '../../components/ui/Input'
import { useAppStore } from '../../store/useAppStore'
import { SupplierFormDialog } from './SupplierFormDialog'

export function SuppliersContent() {
  const { suppliers, addSupplier, updateSupplier } = useAppStore()
  const [query, setQuery] = useState('')
  const [dialogState, setDialogState] = useState({ open: false, supplier: null })
  const filteredSuppliers = suppliers.filter((supplier) =>
    [supplier.name, supplier.phone, supplier.email, supplier.specialty, supplier.notes]
      .join(' ')
      .toLowerCase()
      .includes(query.toLowerCase()),
  )

  return (
    <>
      <PageHeader
        eyebrow="Red de abastecimiento"
        title="Proveedores"
        description="Base para compras, negociación por rubro, control de lead time y evolución posterior hacia órdenes de compra."
        action={
          <Button onClick={() => setDialogState({ open: true, supplier: null })}>
            Nuevo proveedor
          </Button>
        }
      />

      <Card className="mb-6">
        <Input
          placeholder="Buscar por proveedor, rubro, teléfono o email"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </Card>

      <div className="grid gap-4 xl:grid-cols-3">
        {filteredSuppliers.map((supplier) => (
          <Card key={supplier.id}>
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.28em] text-stone-500">
                  Proveedor
                </p>
                <h2 className="mt-3 text-2xl font-semibold text-stone-900">
                  {supplier.name}
                </h2>
              </div>
              <Badge variant="success">Activo</Badge>
            </div>
            <p className="mt-4 text-sm font-medium text-stone-700">
              {supplier.specialty}
            </p>
            <div className="mt-4 space-y-2 text-sm text-stone-600">
              <p>{supplier.phone}</p>
              <p>{supplier.email}</p>
              <p>{supplier.notes}</p>
            </div>
            <div className="mt-6">
              <Button
                variant="secondary"
                onClick={() => setDialogState({ open: true, supplier })}
              >
                Editar proveedor
              </Button>
            </div>
          </Card>
        ))}
      </div>

      <SupplierFormDialog
        open={dialogState.open}
        supplier={dialogState.supplier}
        onClose={() => setDialogState({ open: false, supplier: null })}
        onSubmit={(values) => {
          if (dialogState.supplier) {
            updateSupplier(dialogState.supplier.id, values)
            toast.success('Proveedor actualizado')
            return
          }

          addSupplier(values)
          toast.success('Proveedor agregado')
        }}
      />
    </>
  )
}
