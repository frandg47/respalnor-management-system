import {
  demoActivity,
  demoCustomers,
  demoProducts,
  demoSales,
  demoSuppliers,
  salesSeries,
} from '../data/demoData'

export function getInitialData() {
  return {
    products: demoProducts,
    customers: demoCustomers,
    suppliers: demoSuppliers,
    sales: demoSales,
    activity: demoActivity,
    salesSeries,
  }
}
