import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(value) {
  return new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    maximumFractionDigits: 0,
  }).format(value)
}

export function formatShortDate(value) {
  return new Intl.DateTimeFormat('es-AR', {
    day: '2-digit',
    month: 'short',
  }).format(new Date(value))
}

export function formatDateTime(value) {
  return new Intl.DateTimeFormat('es-AR', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(value))
}

export function formatDate(value) {
  return new Intl.DateTimeFormat('es-AR', {
    dateStyle: 'medium',
  }).format(new Date(value))
}

export function getSalePaidAmount(sale) {
  return (sale.payments ?? []).reduce((sum, payment) => sum + payment.amount, 0)
}

export function getSaleBalance(sale) {
  return Math.max(sale.total - getSalePaidAmount(sale), 0)
}

export function getSalePaymentProgress(sale) {
  if (!sale.total) {
    return 0
  }

  return Math.min(Math.round((getSalePaidAmount(sale) / sale.total) * 100), 100)
}

export function getPaymentStatusLabel(sale) {
  const balance = getSaleBalance(sale)

  if (balance <= 0) {
    return 'Pago completo'
  }

  if (getSalePaidAmount(sale) > 0) {
    return 'Pago parcial'
  }

  return 'Sin pagos'
}
