import { Navigate, Outlet } from 'react-router'
import { useAuth } from '../context/AuthContext.jsx'

export default function GuestRoute() {
  const { user } = useAuth()

  if (user) {
    return <Navigate to="/" replace />
  }

  return <Outlet />
}
