import api from '../api/axios.js'
import { ENDPOINTS } from '../api/endpoints.js'

export const signup = (payload) => api.post(ENDPOINTS.auth.signup, payload).then((res) => res.data)

export const login = (payload) => api.post(ENDPOINTS.auth.login, payload).then((res) => res.data)

export const logout = () => api.get(ENDPOINTS.auth.logout).then((res) => res.data)
