import { useState } from 'react'
import { Link, NavLink, Outlet, useNavigate } from 'react-router'
import { useAuth } from '../context/AuthContext.jsx'
import { DASHBOARD_NAV } from '../config/navigation.js'
import Button from '../components/Button.jsx'

const navClass = ({ isActive }) =>
  `block rounded-lg px-3 py-2 text-sm font-medium transition ${
    isActive ? 'bg-indigo-50 text-indigo-700' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
  }`

export default function DashboardLayout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [drawerOpen, setDrawerOpen] = useState(false)
  const items = DASHBOARD_NAV[user.role] ?? []

  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }

  const sidebar = (
    <div className="flex h-full flex-col gap-6 p-4">
      <Link to="/" className="px-3 text-lg font-bold text-indigo-600">ShopSphere</Link>
      <nav className="flex flex-col gap-1">
        {items.map((item) => (
          <NavLink key={item.to} to={item.to} end={item.end} className={navClass} onClick={() => setDrawerOpen(false)}>
            {item.label}
          </NavLink>
        ))}
      </nav>
      <div className="mt-auto border-t border-slate-200 pt-4">
        <Link to="/" className="block px-3 py-2 text-sm text-slate-500 hover:text-slate-900">Back to shop</Link>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-slate-50">
      <aside className="fixed inset-y-0 left-0 hidden w-64 border-r border-slate-200 bg-white lg:block">
        {sidebar}
      </aside>

      {drawerOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-slate-900/40" onClick={() => setDrawerOpen(false)} />
          <aside className="absolute inset-y-0 left-0 w-64 bg-white shadow-xl">{sidebar}</aside>
        </div>
      )}

      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white/90 px-4 backdrop-blur sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="rounded-md px-2 py-1.5 text-sm font-medium text-slate-600 hover:bg-slate-100 lg:hidden"
              onClick={() => setDrawerOpen(true)}
            >
              Menu
            </button>
            <span className="hidden text-sm text-slate-500 sm:inline">
              Signed in as <span className="font-medium text-slate-800">{user.name}</span>
            </span>
          </div>
          <Button variant="secondary" onClick={handleLogout}>Log out</Button>
        </header>

        <main className="p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
