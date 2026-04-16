import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { Dialog } from '../../components/ui/Dialog'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { Select } from '../../components/ui/Select'
import { Textarea } from '../../components/ui/Textarea'
import { productCategories, productStatuses } from '../../lib/constants'

const productSchema = z.object({
  name: z.string().min(3, 'Ingresá un nombre válido.'),
  category: z.string().min(1, 'Seleccioná una categoría.'),
  price: z.coerce.number().min(1, 'Ingresá un precio mayor a cero.'),
  stock: z.coerce.number().min(0, 'El stock no puede ser negativo.'),
  description: z.string().min(10, 'Sumá una descripción breve.'),
  status: z.string().min(1, 'Elegí un estado.'),
  image: z.string().url('Ingresá una URL de imagen válida.'),
  supplierId: z.string().min(1, 'Elegí un proveedor.'),
})

export function ProductFormDialog({
  open,
  onClose,
  onSubmit,
  product,
  suppliers,
}) {
  const form = useForm({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: '',
      category: productCategories[0],
      price: '',
      stock: '',
      description: '',
      status: productStatuses[0],
      image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
      supplierId: suppliers[0]?.id ?? '',
    },
  })

  useEffect(() => {
    if (!open) {
      return
    }

    form.reset(
      product ?? {
        name: '',
        category: productCategories[0],
        price: '',
        stock: '',
        description: '',
        status: productStatuses[0],
        image:
          'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
        supplierId: suppliers[0]?.id ?? '',
      },
    )
  }, [form, open, product, suppliers])

  const fields = form.formState.errors

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={product ? 'Editar producto' : 'Nuevo producto'}
      description="La demo contempla campos comerciales reales y deja prevista la evolución hacia variantes por color, material, medida o tapizado."
    >
      <form
        className="grid gap-4 md:grid-cols-2"
        onSubmit={form.handleSubmit((values) => {
          onSubmit(values)
          onClose()
        })}
      >
        <div className="md:col-span-2">
          <Input placeholder="Nombre del producto" {...form.register('name')} />
          {fields.name ? <FormError message={fields.name.message} /> : null}
        </div>
        <div>
          <Select {...form.register('category')}>
            {productCategories.map((category) => (
              <option key={category}>{category}</option>
            ))}
          </Select>
          {fields.category ? <FormError message={fields.category.message} /> : null}
        </div>
        <div>
          <Select {...form.register('status')}>
            {productStatuses.map((status) => (
              <option key={status}>{status}</option>
            ))}
          </Select>
        </div>
        <div>
          <Input type="number" placeholder="Precio" {...form.register('price')} />
          {fields.price ? <FormError message={fields.price.message} /> : null}
        </div>
        <div>
          <Input type="number" placeholder="Stock" {...form.register('stock')} />
          {fields.stock ? <FormError message={fields.stock.message} /> : null}
        </div>
        <div className="md:col-span-2">
          <Select {...form.register('supplierId')}>
            {suppliers.map((supplier) => (
              <option key={supplier.id} value={supplier.id}>
                {supplier.name}
              </option>
            ))}
          </Select>
          {fields.supplierId ? <FormError message={fields.supplierId.message} /> : null}
        </div>
        <div className="md:col-span-2">
          <Input placeholder="URL de imagen" {...form.register('image')} />
          {fields.image ? <FormError message={fields.image.message} /> : null}
        </div>
        <div className="md:col-span-2">
          <Textarea
            placeholder="Descripción comercial"
            {...form.register('description')}
          />
          {fields.description ? (
            <FormError message={fields.description.message} />
          ) : null}
        </div>
        <div className="md:col-span-2 flex justify-end gap-3">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="submit">{product ? 'Guardar cambios' : 'Crear producto'}</Button>
        </div>
      </form>
    </Dialog>
  )
}

function FormError({ message }) {
  return <p className="mt-2 text-xs font-medium text-rose-600">{message}</p>
}
