import { createContext, useContext, useState } from 'react'
import api from '../api/axios.js'

const STORAGE_KEY = 'shopsphere_user'

const AuthContext = createContext(null)

const readStoredUser = () => {
  const raw = localStorage.getItem(STORAGE_KEY)
  return raw ? JSON.parse(raw) : null
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readStoredUser)

  const saveUser = (nextUser) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextUser))
    setUser(nextUser)
  }

  const signup = async (values) => {
    const { data } = await api.post('/auth/signup', values)
    saveUser(data.user)
    return data.user
  }

  const login = async (values) => {
    const { data } = await api.post('/auth/login', values)
    saveUser(data.user)
    return data.user
  }

  const logout = async () => {
    try {
      await api.get('/auth/logout')
    } finally {
      localStorage.removeItem(STORAGE_KEY)
      setUser(null)
    }
  }

  return (
    <AuthContext.Provider value={{ user, signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
