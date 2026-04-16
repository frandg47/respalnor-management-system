# Respalnor Demo

Demo funcional de gestión comercial para una tienda/showroom de muebles construida con `React + Vite + JavaScript + Tailwind CSS + React Router + Zustand + React Hook Form + Zod + Sonner + Recharts`.

## Stack y decisiones

- `React + Vite`: arranque rápido, DX simple y base escalable.
- `JavaScript`: acelera la demo inicial; la complejidad actual no justifica TypeScript todavía.
- `Zustand`: estado global liviano para conectar dashboard, productos, clientes, proveedores, POS, ventas e inventario sin sobreingeniería.
- `Mock data + servicio local`: permite mostrar una demo sólida mañana y deja la app lista para migrar luego a Supabase o API real con una capa de servicios.
- `React Hook Form + Zod`: formularios simples con validación consistente.
- `Recharts`: gráfico de ventas para lectura ejecutiva.

## Arquitectura

```text
src/
  app/
  components/
    shared/
    ui/
  data/
  features/
    customers/
    dashboard/
    inventory/
    products/
    sales/
    suppliers/
  layouts/
  lib/
  pages/
  routes/
  services/
  store/
```

## Alcance actual

- Dashboard con KPIs, gráfico, actividad reciente y accesos rápidos.
- Gestión de productos con búsqueda, filtro por categoría y alta/edición.
- Gestión de clientes con búsqueda y alta/edición.
- Gestión de proveedores con alta/edición.
- POS básico con carrito, cliente, medio de pago, confirmación y descuento local de stock.
- Historial de ventas con filtros por estado, cliente y fecha.
- Inventario base con alertas visuales de stock bajo.
- Login mock para presentación comercial.

## Supuestos de negocio usados en la demo

- El showroom necesita priorizar velocidad operativa comercial antes que procesos administrativos complejos.
- Una venta impacta stock inmediatamente al confirmarse.
- Los estados iniciales de venta pueden modelarse con `Confirmada`, `Preparación` y `Entregada`.
- Los productos pueden venderse por unidad y todavía no requieren combinatoria completa de variantes.
- Los proveedores se usan como referencia comercial y de abastecimiento, no todavía como módulo de compras completo.
- La moneda base de la demo es ARS.

## Pendientes para discovery con el cliente

- Flujo real desde consulta hasta entrega: reserva, anticipo, saldo, fabricación, despacho.
- Si existen muebles a medida y cómo se cotizan.
- Reglas reales de stock: reservado, disponible, bajo pedido, consignación.
- Necesidad de caja diaria, arqueo y múltiples medios de pago por venta.
- Manejo de cuentas corrientes de clientes y proveedores.
- Roles reales: vendedor, administración, depósito, gerencia.
- Reportes prioritarios para operación y dirección.
- Integraciones futuras: WhatsApp, e-commerce, catálogo online.

## Hoja de ruta

### Etapa 1: Demo inicial

- Dashboard comercial.
- Productos, clientes y proveedores.
- Ventas básicas y stock simple.
- Datos demo coherentes y navegación completa.

### Etapa 2: Operación real

- Autenticación y persistencia real.
- Roles y permisos.
- Caja y medios de pago reales.
- Cuentas corrientes.
- Reportes operativos.
- Movimientos de stock.
- Estados de pedidos y entregas.

### Etapa 3: Evolución

- Multiusuario.
- Auditoría.
- Compras.
- Producción y pedidos a medida.
- Estadísticas avanzadas.
- Catálogo online.
- Integración con WhatsApp o e-commerce.

## Cómo correr el proyecto

```bash
npm install
npm run dev
```

## Próximos pasos recomendados

1. Hacer el discovery con el cliente usando esta demo como artefacto de conversación.
2. Validar entidades reales, estados, flujos y reportes críticos.
3. Definir si la siguiente iteración va con Supabase o backend propio.
4. Migrar la capa `services/` a persistencia real sin reestructurar la UI.
