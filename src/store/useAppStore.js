import { create } from 'zustand'
import { getInitialData } from '../services/mockDatabase'

const initialData = getInitialData()

function buildSaleActivity(sale, customerName) {
  return {
    id: `act-${sale.id}`,
    title: 'Pedido registrado',
    description: `${customerName} confirmó un pedido por ${sale.total.toLocaleString('es-AR')}.`,
    time: 'Recién',
  }
}

export const useAppStore = create((set, get) => ({
  ...initialData,
  addProduct: (payload) =>
    set((state) => ({
      products: [
        {
          id: `pro-${crypto.randomUUID().slice(0, 6)}`,
          variants: [],
          sku: `SKU-${Math.floor(Math.random() * 900 + 100)}`,
          ...payload,
        },
        ...state.products,
      ],
    })),
  updateProduct: (id, payload) =>
    set((state) => ({
      products: state.products.map((product) =>
        product.id === id ? { ...product, ...payload } : product,
      ),
    })),
  addCustomer: (payload) =>
    set((state) => ({
      customers: [
        {
          id: `cus-${crypto.randomUUID().slice(0, 6)}`,
          createdAt: new Date().toISOString(),
          ...payload,
        },
        ...state.customers,
      ],
    })),
  updateCustomer: (id, payload) =>
    set((state) => ({
      customers: state.customers.map((customer) =>
        customer.id === id ? { ...customer, ...payload } : customer,
      ),
    })),
  addSupplier: (payload) =>
    set((state) => ({
      suppliers: [
        {
          id: `sup-${crypto.randomUUID().slice(0, 6)}`,
          ...payload,
        },
        ...state.suppliers,
      ],
    })),
  updateSupplier: (id, payload) =>
    set((state) => ({
      suppliers: state.suppliers.map((supplier) =>
        supplier.id === id ? { ...supplier, ...payload } : supplier,
      ),
    })),
  createSale: ({
    customerId,
    items,
    payments = [],
    paymentPlan,
    deliveryDate,
    leadTimeWeeks,
    surcharge = 0,
    status = 'Confirmado',
  }) => {
    const state = get()
    const subtotal = items.reduce(
      (sum, item) => sum + item.quantity * item.unitPrice,
      0,
    )
    const sale = {
      id: `sal-${Date.now()}`,
      customerId,
      items,
      subtotal,
      total: subtotal + surcharge,
      surcharge,
      paymentPlan,
      payments: payments.map((payment, index) => ({
        id: `pay-${Date.now()}-${index}`,
        ...payment,
      })),
      status,
      deliveryDate,
      leadTimeWeeks,
      createdAt: new Date().toISOString(),
    }

    const customer = state.customers.find((entry) => entry.id === customerId)

    set({
      sales: [sale, ...state.sales],
      activity: [buildSaleActivity(sale, customer?.name ?? 'Cliente'), ...state.activity],
    })
  },
  updateSale: (saleId, payload) =>
    set((state) => ({
      sales: state.sales.map((sale) =>
        sale.id === saleId ? { ...sale, ...payload } : sale,
      ),
    })),
  addPaymentToSale: (saleId, payment) =>
    set((state) => ({
      sales: state.sales.map((sale) =>
        sale.id === saleId
          ? {
              ...sale,
              payments: [
                ...(sale.payments ?? []),
                {
                  id: `pay-${saleId}-${Date.now()}`,
                  ...payment,
                },
              ],
            }
          : sale,
      ),
    })),
}))
