import axios from 'axios'
import { STORAGE_KEYS } from '../config/constants.js'

const api = axios.create({
  baseURL: 'http://localhost:3000',
  withCredentials: true,
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const isLoginRequest = error.config?.url?.endsWith('/auth/login')

    if (error.response?.status === 401 && !isLoginRequest) {
      localStorage.removeItem(STORAGE_KEYS.user)
      if (window.location.pathname !== '/login') window.location.assign('/login')
    }

    return Promise.reject(error)
  }
)

export default api
