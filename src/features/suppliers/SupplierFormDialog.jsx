import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { Dialog } from '../../components/ui/Dialog'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { Textarea } from '../../components/ui/Textarea'

const supplierSchema = z.object({
  name: z.string().min(3, 'Ingresá un nombre válido.'),
  phone: z.string().min(6, 'Ingresá un teléfono.'),
  email: z.string().email('Ingresá un email válido.'),
  specialty: z.string().min(3, 'Indicá el rubro.'),
  notes: z.string().min(4, 'Agregá observaciones.'),
})

export function SupplierFormDialog({ open, onClose, onSubmit, supplier }) {
  const form = useForm({
    resolver: zodResolver(supplierSchema),
    defaultValues: { name: '', phone: '', email: '', specialty: '', notes: '' },
  })

  useEffect(() => {
    if (open) {
      form.reset(supplier ?? { name: '', phone: '', email: '', specialty: '', notes: '' })
    }
  }, [form, open, supplier])

  const errors = form.formState.errors

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={supplier ? 'Editar proveedor' : 'Nuevo proveedor'}
      description="Proveedor pensado para una operación comercial con compras, reposición y pedidos futuros por línea o material."
    >
      <form
        className="grid gap-4 md:grid-cols-2"
        onSubmit={form.handleSubmit((values) => {
          onSubmit(values)
          onClose()
        })}
      >
        <div className="md:col-span-2">
          <Input placeholder="Nombre del proveedor" {...form.register('name')} />
          {errors.name ? <FormError message={errors.name.message} /> : null}
        </div>
        <div>
          <Input placeholder="Teléfono" {...form.register('phone')} />
          {errors.phone ? <FormError message={errors.phone.message} /> : null}
        </div>
        <div>
          <Input placeholder="Email" {...form.register('email')} />
          {errors.email ? <FormError message={errors.email.message} /> : null}
        </div>
        <div className="md:col-span-2">
          <Input placeholder="Rubro / especialidad" {...form.register('specialty')} />
          {errors.specialty ? <FormError message={errors.specialty.message} /> : null}
        </div>
        <div className="md:col-span-2">
          <Textarea placeholder="Observaciones" {...form.register('notes')} />
          {errors.notes ? <FormError message={errors.notes.message} /> : null}
        </div>
        <div className="md:col-span-2 flex justify-end gap-3">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="submit">
            {supplier ? 'Guardar cambios' : 'Crear proveedor'}
          </Button>
        </div>
      </form>
    </Dialog>
  )
}

function FormError({ message }) {
  return <p className="mt-2 text-xs font-medium text-rose-600">{message}</p>
}
