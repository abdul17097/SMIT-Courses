import { Navigate, Outlet } from 'react-router'
import { useAuth } from '../context/AuthContext.jsx'
import { getHomePath } from '../config/roles.js'

export default function GuestRoute() {
  const { user } = useAuth()

  if (user) {
    return <Navigate to={getHomePath(user.role)} replace />
  }

  return <Outlet />
}
