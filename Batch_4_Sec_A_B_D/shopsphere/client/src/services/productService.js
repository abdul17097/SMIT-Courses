import api from '../api/axios.js'
import { ENDPOINTS } from '../api/endpoints.js'

export const getProducts = (params) =>
  api.get(ENDPOINTS.products.list, { params }).then((res) => res.data)

export const getProduct = (id) =>
  api.get(ENDPOINTS.products.detail(id)).then((res) => res.data)

export const createProduct = (payload) =>
  api.post(ENDPOINTS.products.create, payload).then((res) => res.data)

export const getSellerProducts = (params) =>
  api.get(ENDPOINTS.products.mine, { params }).then((res) => res.data)

export const getAllProductsForAdmin = (params) =>
  api.get(ENDPOINTS.products.all, { params }).then((res) => res.data)
