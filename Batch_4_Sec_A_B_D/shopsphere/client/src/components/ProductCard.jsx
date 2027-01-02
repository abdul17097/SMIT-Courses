import { Link } from 'react-router'
import { formatPrice } from '../utils/helpers.js'

export default function ProductCard({ product }) {
  const inStock = product.stock > 0

  return (
    <Link
      to={`/products/${product._id}`}
      className="group flex flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:ring-indigo-200"
    >
      <div className="relative aspect-square overflow-hidden bg-slate-100">
        {product.imageUrl ? (
          <img
            src={product.imageUrl}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-slate-400">No image</div>
        )}
        <span className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-xs font-medium shadow-sm ${
          inStock ? 'bg-white/90 text-emerald-700' : 'bg-white/90 text-rose-600'
        }`}>
          {inStock ? 'In stock' : 'Sold out'}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-1.5 p-4">
        <span className="text-xs font-semibold uppercase tracking-wide text-indigo-600">{product.category}</span>
        <h3 className="line-clamp-2 font-semibold text-slate-900 group-hover:text-indigo-700">{product.name}</h3>
        <p className="mt-auto pt-3 text-lg font-bold text-slate-900">{formatPrice(product.price)}</p>
      </div>
    </Link>
  )
}
