import { PageHeader } from '../../components/shared/PageHeader'
import { Badge } from '../../components/ui/Badge'
import { Card } from '../../components/ui/Card'
import { Input } from '../../components/ui/Input'
import { useAppStore } from '../../store/useAppStore'
import { useState } from 'react'

export function InventoryContent() {
  const { products } = useAppStore()
  const [query, setQuery] = useState('')
  const filteredProducts = products.filter((product) =>
    [product.name, product.category, product.sku, product.description]
      .join(' ')
      .toLowerCase()
      .includes(query.toLowerCase()),
  )

  return (
    <>
      <PageHeader
        eyebrow="Base de stock"
        title="Inventario actual"
        description="Vista preparada para crecer hacia movimientos de stock, compras, ajustes, reservas y entregas parciales."
      />

      <Card>
        <div className="mb-6 max-w-xl">
          <Input
            placeholder="Buscar por producto, SKU o categoría"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
        <div className="grid gap-4">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="grid gap-4 rounded-[28px] border border-stone-200 bg-white px-5 py-5 md:grid-cols-[1.2fr_160px_180px] md:items-center"
            >
              <div>
                <p className="text-xs uppercase tracking-[0.28em] text-stone-500">
                  {product.category}
                </p>
                <h2 className="mt-2 text-xl font-semibold text-stone-900">
                  {product.name}
                </h2>
                <p className="mt-2 text-sm text-stone-500">{product.sku}</p>
              </div>
              <div>
                <p className="text-sm text-stone-500">Stock disponible</p>
                <p className="mt-2 text-3xl font-semibold text-stone-950">
                  {product.stock}
                </p>
              </div>
              <div className="flex justify-start md:justify-end">
                <Badge variant={product.stock <= 4 ? 'warning' : 'success'}>
                  {product.stock <= 4 ? 'Reposición sugerida' : 'Stock saludable'}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </>
  )
}
