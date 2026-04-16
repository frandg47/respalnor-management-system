import { useState } from 'react'
import { ChevronLeft, ChevronRight, Menu, Plus, X } from 'lucide-react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { appNavigation } from '../lib/navigation'
import { cn } from '../lib/utils'
import { useAppStore } from '../store/useAppStore'

export function AppShell() {
  const location = useLocation()
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false)
  const { sales } = useAppStore()
  const activeOrders = sales.filter((sale) => sale.status !== 'Entregada').length
  const nextDeliveries = sales.filter(
    (sale) => new Date(sale.deliveryDate) >= new Date('2026-04-16T00:00:00'),
  ).length
  const currentPage = getPageMeta(location.pathname)

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(114,90,67,0.08),_transparent_28%),linear-gradient(180deg,_#fbf9f8_0%,_#f6f3f2_100%)] text-[color:var(--foreground)]">
      <div className="flex min-h-screen">
        <aside
          className={cn(
            'fixed inset-y-0 left-0 z-40 flex h-dvh flex-col overflow-hidden bg-[color:var(--primary)] px-4 py-6 text-stone-200 shadow-[24px_0_60px_rgba(4,22,39,0.18)] transition-[width,transform] duration-300 lg:translate-x-0',
            isSidebarCollapsed ? 'w-[5.5rem]' : 'w-[16.5rem]',
            isSidebarOpen ? 'translate-x-0' : '-translate-x-full',
          )}
        >
          <div
            className={cn(
              'flex items-start justify-between gap-3',
              isSidebarCollapsed && 'justify-center',
            )}
          >
            <div
              className={cn(
                'min-w-0 flex-1 overflow-hidden px-2 pt-1',
                isSidebarCollapsed && 'hidden lg:block',
              )}
            >
              <p className="font-display truncate text-center text-xl font-semibold tracking-[0.28em] text-[#d2b496]">
                RESPALNOR
              </p>
            </div>
            <div
              className={cn(
                'flex items-center gap-2',
                isSidebarCollapsed && 'w-full justify-center',
              )}
            >
              <button
                type="button"
                className="hidden rounded-full bg-white/8 p-2 text-stone-300 lg:inline-flex"
                onClick={() => setIsSidebarCollapsed((value) => !value)}
                aria-label={isSidebarCollapsed ? 'Expandir sidebar' : 'Ocultar sidebar'}
              >
                {isSidebarCollapsed ? (
                  <ChevronRight className="h-4 w-4" />
                ) : (
                  <ChevronLeft className="h-4 w-4" />
                )}
              </button>
              <button
                type="button"
                className="rounded-full bg-white/8 p-2 text-stone-300 lg:hidden"
                onClick={() => setIsSidebarOpen(false)}
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="scrollbar-subtle mt-10 flex-1 overflow-y-auto pr-1">
            <nav className="space-y-2">
              {appNavigation.map((item) => {
                const Icon = item.icon

                return (
                  <NavLink
                    key={item.href}
                    to={item.href}
                    end
                    className={({ isActive }) =>
                      cn(
                        'relative flex items-center rounded-xl px-4 py-3 text-sm transition',
                        isSidebarCollapsed
                          ? 'justify-center gap-0 px-2'
                          : 'gap-3',
                        isActive
                          ? 'bg-white/6 text-white'
                          : 'text-stone-300 hover:bg-white/5 hover:text-white',
                      )
                    }
                    onClick={() => setIsSidebarOpen(false)}
                  >
                    {({ isActive }) => (
                      <>
                        <span
                          className={cn(
                            'absolute left-0 h-7 w-1 rounded-full transition',
                            isActive ? 'bg-[color:var(--secondary)]' : 'bg-transparent',
                          )}
                        />
                        <Icon className="h-4 w-4" />
                        {!isSidebarCollapsed ? <span>{item.label}</span> : null}
                      </>
                    )}
                  </NavLink>
                )
              })}
            </nav>
          </div>

          <div
            className={cn(
              'mt-4 rounded-[18px] bg-white/8 p-2.5',
              isSidebarCollapsed && 'px-2',
            )}
          >
            <div
              className={cn(
                'flex min-w-0 items-center gap-3 rounded-[16px] px-2 py-2',
                isSidebarCollapsed && 'justify-center px-0',
              )}
            >
              <div className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl bg-[linear-gradient(135deg,var(--primary)_0%,var(--primary-container)_100%)] text-sm font-semibold text-white">
                <img
                  src="/logo_respalnor.jpg"
                  alt="Respalnor"
                  className="h-full w-full object-cover"
                />
              </div>
              {!isSidebarCollapsed ? (
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-white">Matías</p>
                  <p className="truncate text-xs text-stone-300/75">
                    Gerencia comercial
                  </p>
                </div>
              ) : null}
            </div>
          </div>
        </aside>

        <div
          className={cn(
            'flex min-h-screen flex-1 flex-col transition-[padding] duration-300',
            isSidebarCollapsed ? 'lg:pl-[5.5rem]' : 'lg:pl-[16.5rem]',
          )}
        >
          <header className="sticky top-0 z-30 bg-[rgb(251_249_248_/_0.82)] backdrop-blur-xl">
            <div className="mx-auto flex w-full max-w-[1600px] items-center gap-4 px-4 py-4 sm:px-6 xl:px-8">
              <button
                type="button"
                className="rounded-xl bg-[color:var(--surface-lowest)] p-3 text-[color:var(--primary)] shadow-[var(--shadow-ambient)] lg:hidden"
                onClick={() => setIsSidebarOpen(true)}
              >
                <Menu className="h-5 w-5" />
              </button>

              <p className="font-display truncate text-[1.05rem] font-semibold tracking-[0.28em] text-[#725a43] lg:hidden">
                RESPALNOR
              </p>

              <div className="hidden min-w-0 flex-1 items-center gap-4 md:flex">
                <div className="min-w-0">
                  <p className="text-xs uppercase tracking-[0.24em] text-[color:var(--secondary-soft)]">
                    {currentPage.eyebrow}
                  </p>
                  <h1 className="font-display mt-1 truncate text-2xl font-semibold text-[color:var(--primary)]">
                    {currentPage.title}
                  </h1>
                </div>
                <div className="ml-auto hidden items-center gap-2 xl:flex">
                  <Link
                    to="/orders"
                    className="rounded-[14px] bg-[rgb(255_255_255_/_0.75)] px-3 py-2 text-xs font-medium text-[color:var(--muted)] shadow-[var(--shadow-ambient)] transition hover:bg-white"
                  >
                    Pedidos: <span className="text-[color:var(--primary)]">{activeOrders}</span>
                  </Link>
                  <Link
                    to="/deliveries"
                    className="rounded-[14px] bg-[rgb(255_255_255_/_0.75)] px-3 py-2 text-xs font-medium text-[color:var(--muted)] shadow-[var(--shadow-ambient)] transition hover:bg-white"
                  >
                    Entregas: <span className="text-[color:var(--primary)]">{nextDeliveries}</span>
                  </Link>
                </div>
              </div>

              <Link
                to="/sales/new"
                className="ml-auto inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-[linear-gradient(135deg,var(--primary)_0%,var(--primary-container)_100%)] px-4 text-sm font-medium !text-white shadow-[0_20px_40px_rgb(4_22_39_/_0.18)] transition hover:brightness-110"
              >
                <Plus className="h-4 w-4 text-white" />
                <span className="hidden sm:inline">Nueva venta</span>
              </Link>
            </div>
          </header>

          <main className="mx-auto flex w-full max-w-[1600px] flex-1 flex-col px-4 py-6 sm:px-6 xl:px-8">
            <Outlet />
          </main>
        </div>
      </div>

      {isSidebarOpen ? (
        <button
          type="button"
          className="fixed inset-0 z-30 bg-stone-950/50 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      ) : null}
    </div>
  )
}

function getPageMeta(pathname) {
  const routes = [
    { match: '/dashboard', title: 'Dashboard', eyebrow: 'Panel' },
    { match: '/products', title: 'Productos', eyebrow: 'Catálogo' },
    { match: '/customers', title: 'Clientes', eyebrow: 'Comercial' },
    { match: '/suppliers', title: 'Proveedores', eyebrow: 'Abastecimiento' },
    { match: '/orders', title: 'Pedidos', eyebrow: 'Operación' },
    { match: '/tracking', title: 'Seguimiento', eyebrow: 'Operación' },
    { match: '/sales/new', title: 'Nueva venta', eyebrow: 'Ventas' },
    { match: '/sales', title: 'Historial de ventas', eyebrow: 'Ventas' },
    { match: '/deliveries', title: 'Calendario de entregas', eyebrow: 'Agenda' },
    { match: '/inventory', title: 'Inventario', eyebrow: 'Stock' },
    { match: '/settings', title: 'Configuración', eyebrow: 'Sistema' },
  ]

  return (
    routes.find((route) => pathname === route.match || pathname.startsWith(`${route.match}/`)) ??
    { title: 'Respalnor', eyebrow: 'Gestión' }
  )
}
