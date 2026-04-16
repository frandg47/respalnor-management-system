import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { toast } from 'sonner'
import { PageHeader } from '../../components/shared/PageHeader'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Input } from '../../components/ui/Input'
import { Select } from '../../components/ui/Select'
import { productCategories } from '../../lib/constants'
import { formatCurrency } from '../../lib/utils'
import { useAppStore } from '../../store/useAppStore'
import { ProductFormDialog } from './ProductFormDialog'

export function ProductsContent() {
  const { products, suppliers, addProduct, updateProduct } = useAppStore()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('Todas')
  const [dialogState, setDialogState] = useState({ open: false, product: null })

  const filteredProducts = useMemo(
    () =>
      products.filter((product) => {
        const matchesQuery = [product.name, product.description, product.sku]
          .join(' ')
          .toLowerCase()
          .includes(query.toLowerCase())
        const matchesCategory =
          category === 'Todas' || product.category === category

        return matchesQuery && matchesCategory
      }),
    [category, products, query],
  )

  return (
    <>
      <PageHeader
        eyebrow="Catálogo comercial"
        title="Productos"
        description="Módulo base para exhibición, venta y futura administración de variantes, stock y proveedores."
        action={
          <Button onClick={() => setDialogState({ open: true, product: null })}>
            Nuevo producto
          </Button>
        }
      />

      <Card>
        <div className="flex flex-col gap-4 lg:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-3.5 h-4 w-4 text-stone-400" />
            <Input
              className="pl-10"
              placeholder="Buscar por nombre, SKU o descripción"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </div>
          <div className="w-full lg:w-64">
            <Select value={category} onChange={(event) => setCategory(event.target.value)}>
              <option>Todas</option>
              {productCategories.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </Select>
          </div>
        </div>

        <div className="mt-6 grid gap-4 xl:grid-cols-2">
          {filteredProducts.map((product) => {
            const supplier = suppliers.find((item) => item.id === product.supplierId)

            return (
              <article
                key={product.id}
                className="overflow-hidden rounded-[30px] border border-stone-200 bg-[#fbfaf8]"
              >
                <div className="grid gap-0 md:grid-cols-[220px_1fr]">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full min-h-56 w-full object-cover"
                  />
                  <div className="p-5">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-xs uppercase tracking-[0.3em] text-stone-500">
                          {product.category}
                        </p>
                        <h2 className="mt-2 text-2xl font-semibold text-stone-950">
                          {product.name}
                        </h2>
                      </div>
                      <Badge variant={product.stock <= 4 ? 'warning' : 'success'}>
                        Stock {product.stock}
                      </Badge>
                    </div>
                    <p className="mt-4 text-sm leading-7 text-stone-600">
                      {product.description}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {product.variants.map((variant) => (
                        <Badge key={variant}>{variant}</Badge>
                      ))}
                    </div>
                    <div className="mt-5 flex flex-wrap items-end justify-between gap-4">
                      <div>
                        <p className="text-sm text-stone-500">
                          Proveedor: {supplier?.name ?? 'Sin asignar'}
                        </p>
                        <p className="mt-1 text-2xl font-semibold text-stone-950">
                          {formatCurrency(product.price)}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <Badge variant="accent" className="m-auto p-3">{product.status}</Badge>
                        <Button
                          variant="secondary"
                          onClick={() => setDialogState({ open: true, product })}
                        >
                          Editar
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </Card>

      <ProductFormDialog
        open={dialogState.open}
        onClose={() => setDialogState({ open: false, product: null })}
        product={dialogState.product}
        suppliers={suppliers}
        onSubmit={(values) => {
          if (dialogState.product) {
            updateProduct(dialogState.product.id, values)
            toast.success('Producto actualizado')
            return
          }

          addProduct(values)
          toast.success('Producto creado en la demo')
        }}
      />
    </>
  )
}
