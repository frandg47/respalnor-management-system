export function buildCalendarDays(monthDate, sales) {
  const year = monthDate.getFullYear()
  const month = monthDate.getMonth()
  const firstDay = new Date(year, month, 1)
  const lastDay = new Date(year, month + 1, 0)
  const start = new Date(firstDay)
  start.setDate(firstDay.getDate() - firstDay.getDay())
  const end = new Date(lastDay)
  end.setDate(lastDay.getDate() + (6 - lastDay.getDay()))

  const days = []
  for (let day = new Date(start); day <= end; day.setDate(day.getDate() + 1)) {
    const dateKey = day.toISOString().slice(0, 10)
    days.push({
      dateKey,
      dayNumber: day.getDate(),
      isCurrentMonth: day.getMonth() === month,
      deliveries: sales.filter((sale) => sale.deliveryDate === dateKey),
    })
  }

  return days
}

export function statusVariant(status) {
  if (status === 'Entregada') {
    return 'success'
  }

  if (status === 'Lista para entregar') {
    return 'accent'
  }

  if (status === 'Confirmado') {
    return 'neutral'
  }

  return 'warning'
}
