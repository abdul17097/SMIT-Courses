import { useNavigate } from 'react-router'
import { useAuth } from '../context/AuthContext.jsx'

export default function Home() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    navigate('/login', { replace: true })
  }

  return (
    <div className="auth-page">
      <div className="auth-form">
        <h1>Welcome, {user.name}</h1>
        <p>Role: {user.role}</p>
        <button type="button" onClick={handleLogout}>
          Log out
        </button>
      </div>
    </div>
  )
}
