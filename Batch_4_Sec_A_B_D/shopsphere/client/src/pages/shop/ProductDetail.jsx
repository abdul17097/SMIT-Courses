import { useState } from 'react'
import { Link, useParams } from 'react-router'
import useAsync from '../../hooks/useAsync.js'
import * as productService from '../../services/productService.js'
import { useCart } from '../../context/CartContext.jsx'
import Alert from '../../components/Alert.jsx'
import Button from '../../components/Button.jsx'
import { formatPrice } from '../../utils/helpers.js'

function DetailSkeleton() {
  return (
    <div className="grid animate-pulse gap-10 lg:grid-cols-2">
      <div className="aspect-square rounded-3xl bg-slate-200" />
      <div className="space-y-4">
        <div className="h-4 w-1/4 rounded bg-slate-200" />
        <div className="h-8 w-3/4 rounded bg-slate-200" />
        <div className="h-8 w-1/3 rounded bg-slate-200" />
        <div className="h-24 rounded bg-slate-200" />
      </div>
    </div>
  )
}

export default function ProductDetail() {
  const { id } = useParams()
  const { data, error, loading } = useAsync(() => productService.getProduct(id), [id])
  const { addItem } = useCart()
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)

  if (loading) return <DetailSkeleton />
  if (error) return <Alert>{error}</Alert>

  const { product } = data
  const outOfStock = product.stock === 0
  const sellerName = product.seller?.storeName || product.seller?.name || 'Independent seller'

  const handleAdd = () => {
    addItem(product, quantity)
    setAdded(true)
  }

  return (
    <div className="flex flex-col gap-8">
      <nav className="flex flex-wrap items-center gap-2 text-sm text-slate-500">
        <Link to="/" className="hover:text-indigo-600">Home</Link>
        <span>/</span>
        <Link to="/products" className="hover:text-indigo-600">Products</Link>
        <span>/</span>
        <Link to={`/products?category=${product.category}`} className="hover:text-indigo-600">{product.category}</Link>
        <span>/</span>
        <span className="truncate text-slate-900">{product.name}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-2">
        <div className="overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-slate-200">
          {product.imageUrl ? (
            <img src={product.imageUrl} alt={product.name} className="aspect-square w-full object-cover" />
          ) : (
            <div className="flex aspect-square items-center justify-center text-slate-400">No image</div>
          )}
        </div>

        <div className="flex flex-col gap-6">
          <div>
            <span className="inline-flex rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-indigo-700">
              {product.category}
            </span>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">{product.name}</h1>
            <p className="mt-2 text-sm text-slate-500">Sold by <span className="font-medium text-slate-700">{sellerName}</span></p>
          </div>

          <p className="text-4xl font-bold text-slate-900">{formatPrice(product.price)}</p>

          <p className="leading-relaxed text-slate-600">{product.description || 'No description provided.'}</p>

          <p className={`inline-flex w-fit items-center gap-2 rounded-full px-3 py-1 text-sm font-medium ${
            outOfStock ? 'bg-rose-50 text-rose-700' : 'bg-emerald-50 text-emerald-700'
          }`}>
            <span className={`h-2 w-2 rounded-full ${outOfStock ? 'bg-rose-500' : 'bg-emerald-500'}`} />
            {outOfStock ? 'Out of stock' : `${product.stock} available`}
          </p>

          {!outOfStock && (
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center rounded-xl ring-1 ring-slate-300">
                <button
                  type="button"
                  className="px-4 py-2.5 text-lg text-slate-600 hover:bg-slate-100 disabled:opacity-40"
                  disabled={quantity <= 1}
                  onClick={() => setQuantity((q) => Math.max(q - 1, 1))}
                >
                  −
                </button>
                <span className="min-w-12 text-center font-semibold text-slate-900">{quantity}</span>
                <button
                  type="button"
                  className="px-4 py-2.5 text-lg text-slate-600 hover:bg-slate-100 disabled:opacity-40"
                  disabled={quantity >= product.stock}
                  onClick={() => setQuantity((q) => Math.min(q + 1, product.stock))}
                >
                  +
                </button>
              </div>
              <Button onClick={handleAdd} className="flex-1 py-3 sm:flex-none sm:px-8">Add to cart</Button>
            </div>
          )}

          {added && (
            <Alert type="success">
              Added to your cart.{' '}
              <Link to="/cart" className="font-semibold underline">View cart</Link>
            </Alert>
          )}

          <ul className="grid gap-3 rounded-2xl bg-slate-50 p-5 text-sm text-slate-600 ring-1 ring-slate-200 sm:grid-cols-2">
            <li>Cash on delivery</li>
            <li>Tracked by the seller</li>
            <li>One checkout for all sellers</li>
            <li>Secure account checkout</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
