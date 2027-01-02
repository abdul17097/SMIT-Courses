import api from '../api/axios.js'
import { ENDPOINTS } from '../api/endpoints.js'

export const getSellers = (params) =>
  api.get(ENDPOINTS.users.sellers, { params }).then((res) => res.data)

export const approveSeller = (id) =>
  api.patch(ENDPOINTS.users.approveSeller(id)).then((res) => res.data)
