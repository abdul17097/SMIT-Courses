import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import { useAuth } from '../../context/AuthContext.jsx'
import { getHomePath } from '../../config/roles.js'
import Alert from '../../components/Alert.jsx'
import Button from '../../components/Button.jsx'
import FormField, { inputClass } from '../../components/FormField.jsx'
import { getErrorMessage } from '../../utils/helpers.js'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      const user = await login(form)
      navigate(location.state?.from || getHomePath(user.role), { replace: true })
    } catch (err) {
      setError(getErrorMessage(err))
      setSubmitting(false)
    }
  }

  return (
    <>
      <h1 className="text-xl font-bold text-slate-900">Welcome back</h1>
      <p className="mt-1 text-sm text-slate-500">Log in to continue.</p>

      <form className="mt-6 flex flex-col gap-4" onSubmit={handleSubmit}>
        <Alert>{error}</Alert>
        <FormField label="Email">
          <input className={inputClass} type="email" name="email" value={form.email} onChange={handleChange} required />
        </FormField>
        <FormField label="Password">
          <input className={inputClass} type="password" name="password" value={form.password} onChange={handleChange} required />
        </FormField>
        <Button type="submit" disabled={submitting} className="w-full">
          {submitting ? 'Logging in...' : 'Log in'}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-500">
        No account?{' '}
        <Link to="/signup" className="font-semibold text-indigo-600 hover:text-indigo-500">Sign up</Link>
      </p>
    </>
  )
}
