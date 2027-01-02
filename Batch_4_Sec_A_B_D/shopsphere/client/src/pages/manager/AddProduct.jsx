import { useState } from 'react'
import { useNavigate } from 'react-router'
import * as productService from '../../services/productService.js'
import { CATEGORIES } from '../../config/constants.js'
import Alert from '../../components/Alert.jsx'
import Button from '../../components/Button.jsx'
import FormField, { inputClass } from '../../components/FormField.jsx'
import PageHeader from '../../components/PageHeader.jsx'
import { getErrorMessage } from '../../utils/helpers.js'

const initialForm = {
  name: '',
  description: '',
  price: '',
  category: CATEGORIES[0],
  stock: '',
  imageUrl: '',
}

export default function AddProduct() {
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
      await productService.createProduct({
        ...form,
        price: Number(form.price),
        stock: Number(form.stock),
      })
      navigate('/manager/products')
    } catch (err) {
      setError(getErrorMessage(err))
      setSubmitting(false)
    }
  }

  return (
    <>
      <PageHeader title="Add product" description="Fill in the details buyers will see." />

      <form onSubmit={handleSubmit} className="grid max-w-3xl gap-5 rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:grid-cols-2">
        <Alert>{error}</Alert>

        <FormField label="Product name" className="sm:col-span-2">
          <input className={inputClass} name="name" value={form.name} onChange={handleChange} required />
        </FormField>
        <FormField label="Description" className="sm:col-span-2">
          <textarea className={`${inputClass} min-h-28`} name="description" value={form.description} onChange={handleChange} />
        </FormField>
        <FormField label="Price (PKR)">
          <input className={inputClass} type="number" min={1} name="price" value={form.price} onChange={handleChange} required />
        </FormField>
        <FormField label="Stock">
          <input className={inputClass} type="number" min={0} name="stock" value={form.stock} onChange={handleChange} required />
        </FormField>
        <FormField label="Category">
          <select className={inputClass} name="category" value={form.category} onChange={handleChange}>
            {CATEGORIES.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>
        </FormField>
        <FormField label="Image URL">
          <input className={inputClass} type="url" name="imageUrl" value={form.imageUrl} onChange={handleChange} />
        </FormField>

        <div className="flex gap-3 sm:col-span-2">
          <Button type="submit" disabled={submitting}>{submitting ? 'Saving...' : 'Save product'}</Button>
          <Button variant="secondary" onClick={() => navigate('/manager/products')}>Cancel</Button>
        </div>
      </form>
    </>
  )
}
