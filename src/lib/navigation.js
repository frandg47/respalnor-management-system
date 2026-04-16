import {
  Boxes,
  CalendarDays,
  LayoutDashboard,
  ListChecks,
  Settings,
  ShoppingBag,
  ShoppingCart,
  Store,
  Users,
} from 'lucide-react'

export const appNavigation = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/products', label: 'Productos', icon: Store },
  { href: '/customers', label: 'Clientes', icon: Users },
  { href: '/suppliers', label: 'Proveedores', icon: Store },
  { href: '/orders', label: 'Pedidos', icon: ShoppingCart },
  { href: '/tracking', label: 'Seguimiento', icon: ListChecks },
  { href: '/sales', label: 'Historial', icon: ShoppingBag },
  { href: '/deliveries', label: 'Entregas', icon: CalendarDays },
  { href: '/inventory', label: 'Inventario', icon: Boxes },
  { href: '/settings', label: 'Configuración', icon: Settings },
]
