import api from '../api/axios.js'
import { ENDPOINTS } from '../api/endpoints.js'

export const placeOrder = (payload) =>
  api.post(ENDPOINTS.orders.create, payload).then((res) => res.data)

export const getMyOrders = () =>
  api.get(ENDPOINTS.orders.mine).then((res) => res.data)

export const getSellerOrders = () =>
  api.get(ENDPOINTS.orders.sellerOrders).then((res) => res.data)

export const updateOrderStatus = (id, payload) =>
  api.patch(ENDPOINTS.orders.updateStatus(id), payload).then((res) => res.data)
