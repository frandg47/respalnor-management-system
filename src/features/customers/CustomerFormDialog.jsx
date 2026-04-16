import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { Dialog } from '../../components/ui/Dialog'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { Textarea } from '../../components/ui/Textarea'

const customerSchema = z.object({
  name: z.string().min(3, 'Ingresá un nombre válido.'),
  phone: z.string().min(6, 'Ingresá un teléfono.'),
  email: z.string().email('Ingresá un email válido.'),
  address: z.string().min(5, 'Ingresá una dirección.'),
  notes: z.string().min(4, 'Agregá una observación breve.'),
})

export function CustomerFormDialog({ open, onClose, onSubmit, customer }) {
  const form = useForm({
    resolver: zodResolver(customerSchema),
    defaultValues: { name: '', phone: '', email: '', address: '', notes: '' },
  })

  useEffect(() => {
    if (open) {
      form.reset(customer ?? { name: '', phone: '', email: '', address: '', notes: '' })
    }
  }, [customer, form, open])

  const errors = form.formState.errors

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={customer ? 'Editar cliente' : 'Nuevo cliente'}
      description="La demo modela un cliente comercial estándar y deja espacio para sumar historial, cuentas corrientes y seguimiento de entregas."
    >
      <form
        className="grid gap-4 md:grid-cols-2"
        onSubmit={form.handleSubmit((values) => {
          onSubmit(values)
          onClose()
        })}
      >
        <div className="md:col-span-2">
          <Input placeholder="Nombre y apellido" {...form.register('name')} />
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
          <Input placeholder="Dirección" {...form.register('address')} />
          {errors.address ? <FormError message={errors.address.message} /> : null}
        </div>
        <div className="md:col-span-2">
          <Textarea placeholder="Observaciones" {...form.register('notes')} />
          {errors.notes ? <FormError message={errors.notes.message} /> : null}
        </div>
        <div className="md:col-span-2 flex justify-end gap-3">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="submit">{customer ? 'Guardar cambios' : 'Crear cliente'}</Button>
        </div>
      </form>
    </Dialog>
  )
}

function FormError({ message }) {
  return <p className="mt-2 text-xs font-medium text-rose-600">{message}</p>
}
