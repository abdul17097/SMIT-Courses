import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { useAuth } from '../../context/AuthContext.jsx'
import { useCart } from '../../context/CartContext.jsx'
import * as orderService from '../../services/orderService.js'
import Alert from '../../components/Alert.jsx'
import Button from '../../components/Button.jsx'
import EmptyState from '../../components/EmptyState.jsx'
import FormField, { inputClass } from '../../components/FormField.jsx'
import PageHeader from '../../components/PageHeader.jsx'
import { formatPrice, getErrorMessage } from '../../utils/helpers.js'

export default function Checkout() {
  const { user } = useAuth()
  const { items, subtotal, clearCart } = useCart()
  const navigate = useNavigate()
  const [shipping, setShipping] = useState({ fullName: user.name, phone: '', address: '', city: '' })
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  if (items.length === 0) {
    return (
      <>
        <PageHeader title="Checkout" />
        <EmptyState
          title="Nothing to check out"
          description="Add products to your cart first."
          action={
            <Link to="/" className="rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500">
              Browse products
            </Link>
          }
        />
      </>
    )
  }

  const handleChange = (e) => setShipping((prev) => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      await orderService.placeOrder({
        items: items.map(({ productId, quantity }) => ({ productId, quantity })),
        shippingAddress: shipping,
      })
      clearCart()
      navigate('/orders', { state: { placed: true } })
    } catch (err) {
      setError(getErrorMessage(err))
      setSubmitting(false)
    }
  }

  return (
    <>
      <PageHeader title="Checkout" description="Where should we deliver your order?" />

      <form id="checkout-form" onSubmit={handleSubmit} className="grid gap-8 lg:grid-cols-3">
        <section className="flex flex-col gap-4 rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-200 lg:col-span-2">
          <Alert>{error}</Alert>

          <div className="grid gap-4 sm:grid-cols-2">
            <FormField label="Full name" className="sm:col-span-2">
              <input className={inputClass} name="fullName" value={shipping.fullName} onChange={handleChange} required />
            </FormField>
            <FormField label="Phone">
              <input className={inputClass} type="tel" name="phone" value={shipping.phone} onChange={handleChange} required />
            </FormField>
            <FormField label="City">
              <input className={inputClass} name="city" value={shipping.city} onChange={handleChange} required />
            </FormField>
            <FormField label="Address" className="sm:col-span-2">
              <input className={inputClass} name="address" value={shipping.address} onChange={handleChange} required />
            </FormField>
          </div>
        </section>

        <aside className="h-fit rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <h2 className="text-lg font-semibold text-slate-900">Summary</h2>
          <ul className="mt-4 space-y-2 text-sm text-slate-600">
            {items.map((item) => (
              <li key={item.productId} className="flex justify-between gap-3">
                <span>{item.name} × {item.quantity}</span>
                <span>{formatPrice(item.price * item.quantity)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex justify-between border-t border-slate-200 pt-4 font-semibold text-slate-900">
            <span>Total</span>
            <span>{formatPrice(subtotal)}</span>
          </div>
          <p className="mt-2 text-xs text-slate-400">Payment: cash on delivery.</p>
          <Button type="submit" form="checkout-form" disabled={submitting} className="mt-6 w-full">
            {submitting ? 'Placing order...' : 'Place order'}
          </Button>
        </aside>
      </form>
    </>
  )
}
