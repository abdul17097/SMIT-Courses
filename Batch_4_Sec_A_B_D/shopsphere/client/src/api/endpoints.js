export const ENDPOINTS = {
  auth: {
    signup: '/auth/signup',
    login: '/auth/login',
    logout: '/auth/logout',
  },
  products: {
    list: '/product/allProduct',
    detail: (id) => `/product/productDetails/${id}`,
    create: '/product/create',
    mine: '/product/allProductBySeller',
    all: '/product/allProductForAdmin',
  },
  orders: {
    create: '/order/newOrder',
    mine: '/order/myOrders',
    sellerOrders: '/order/sellerOrders',
    updateStatus: (id) => `/order/${id}/status`,
  },
  users: {
    sellers: '/user/sellers',
    approveSeller: (id) => `/user/${id}/approve`,
  },
}
