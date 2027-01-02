import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { useAuth } from '../../context/AuthContext.jsx'
import { ROLES, getHomePath } from '../../config/roles.js'
import Alert from '../../components/Alert.jsx'
import Button from '../../components/Button.jsx'
import FormField, { inputClass } from '../../components/FormField.jsx'
import { getErrorMessage } from '../../utils/helpers.js'

const initialForm = {
  name: '',
  email: '',
  password: '',
  role: ROLES.BUYER,
  storeName: '',
}

export default function Signup() {
  const { signup } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState(initialForm)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      const payload = form.role === ROLES.SELLER ? form : { ...form, storeName: undefined }
      const user = await signup(payload)
      navigate(getHomePath(user.role), { replace: true })
    } catch (err) {
      setError(getErrorMessage(err))
      setSubmitting(false)
    }
  }

  return (
    <>
      <h1 className="text-xl font-bold text-slate-900">Create your account</h1>
      <p className="mt-1 text-sm text-slate-500">Shop as a buyer, or sell as a manager.</p>

      <form className="mt-6 flex flex-col gap-4" onSubmit={handleSubmit}>
        <Alert>{error}</Alert>

        <FormField label="Full name">
          <input className={inputClass} type="text" name="name" value={form.name} onChange={handleChange} required />
        </FormField>
        <FormField label="Email">
          <input className={inputClass} type="email" name="email" value={form.email} onChange={handleChange} required />
        </FormField>
        <FormField label="Password">
          <input className={inputClass} type="password" name="password" minLength={6} value={form.password} onChange={handleChange} required />
        </FormField>
        <FormField label="Account type">
          <select className={inputClass} name="role" value={form.role} onChange={handleChange}>
            <option value={ROLES.BUYER}>Buyer</option>
            <option value={ROLES.SELLER}>Manager / Seller</option>
          </select>
        </FormField>
        {form.role === ROLES.SELLER && (
          <FormField label="Store name">
            <input className={inputClass} type="text" name="storeName" value={form.storeName} onChange={handleChange} required />
          </FormField>
        )}

        <Button type="submit" disabled={submitting} className="w-full">
          {submitting ? 'Creating account...' : 'Create account'}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-500">
        Already have an account?{' '}
        <Link to="/login" className="font-semibold text-indigo-600 hover:text-indigo-500">Log in</Link>
      </p>
    </>
  )
}
