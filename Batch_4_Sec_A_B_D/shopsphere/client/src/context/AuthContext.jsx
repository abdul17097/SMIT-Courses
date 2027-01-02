import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import * as authService from '../services/authService.js'
import { STORAGE_KEYS } from '../config/constants.js'

const AuthContext = createContext(null)

const readStoredUser = () => {
  const raw = localStorage.getItem(STORAGE_KEYS.user)
  return raw ? JSON.parse(raw) : null
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readStoredUser)

  const saveUser = useCallback((nextUser) => {
    if (nextUser) localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(nextUser))
    else localStorage.removeItem(STORAGE_KEYS.user)
    setUser(nextUser)
  }, [])

  const login = useCallback(async (values) => {
    const { user: loggedIn } = await authService.login(values)
    saveUser(loggedIn)
    return loggedIn
  }, [saveUser])

  const signup = useCallback(async (values) => {
    const { user: created } = await authService.signup(values)
    saveUser(created)
    return created
  }, [saveUser])

  const logout = useCallback(async () => {
    try {
      await authService.logout()
    } finally {
      saveUser(null)
    }
  }, [saveUser])

  const value = useMemo(
    () => ({ user, login, signup, logout }),
    [user, login, signup, logout]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  return useContext(AuthContext)
}
