import { ROLES } from './roles.js'

export const DASHBOARD_NAV = {
  [ROLES.SELLER]: [
    { label: 'Overview', to: '/manager', end: true },
    { label: 'My products', to: '/manager/products' },
    { label: 'Add product', to: '/manager/products/new' },
    { label: 'Orders', to: '/manager/orders' },
  ],
  [ROLES.ADMIN]: [
    { label: 'Overview', to: '/admin', end: true },
    { label: 'Sellers', to: '/admin/sellers' },
    { label: 'All products', to: '/admin/products' },
  ],
}
