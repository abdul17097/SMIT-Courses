import { Link } from 'react-router'
import useAsync from '../../hooks/useAsync.js'
import * as productService from '../../services/productService.js'
import { CATEGORIES } from '../../config/constants.js'
import Alert from '../../components/Alert.jsx'
import EmptyState from '../../components/EmptyState.jsx'
import ProductCard from '../../components/ProductCard.jsx'
import ProductSkeleton from '../../components/ProductSkeleton.jsx'

const categoryStyles = [
  'from-amber-400 to-orange-500',
  'from-rose-400 to-pink-500',
  'from-sky-400 to-blue-500',
  'from-emerald-400 to-teal-500',
  'from-violet-400 to-purple-500',
]

const features = [
  { title: 'One checkout, many sellers', text: 'Buy from several sellers in a single order. Each seller ships their part.' },
  { title: 'Track every shipment', text: 'See each seller’s status and tracking number from your orders page.' },
  { title: 'Cash on delivery', text: 'Pay when your order arrives. No card needed.' },
]

const primaryLink =
  'inline-flex items-center justify-center rounded-xl bg-white px-6 py-3 text-sm font-semibold text-indigo-700 shadow-lg transition hover:bg-indigo-50'
const secondaryLink =
  'inline-flex items-center justify-center rounded-xl border border-white/30 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10'

export default function Home() {
  const { data, error, loading } = useAsync(() => productService.getProducts({ page: 1 }), [])

  return (
    <div className="flex flex-col gap-16">
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-indigo-500 to-sky-500 px-6 py-16 text-white shadow-xl sm:px-12 sm:py-24">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 left-1/3 h-80 w-80 rounded-full bg-sky-300/20 blur-3xl" />

        <div className="relative max-w-2xl">
          <p className="inline-flex rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider ring-1 ring-white/20">
            Home essentials, simplified
          </p>
          <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            Everything for your home, from sellers you can trust.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-indigo-100 sm:text-lg">
            Kitchen, décor, bedding, lighting and storage, all in one place. Shop once, and track every seller’s delivery.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/products" className={primaryLink}>Shop all products</Link>
            <Link to="/signup" className={secondaryLink}>Start selling</Link>
          </div>
        </div>
      </section>

      <section>
        <div className="mb-6 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">Shop by category</h2>
            <p className="mt-1 text-sm text-slate-500">Find what fits your space.</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {CATEGORIES.map((category, index) => (
            <Link
              key={category}
              to={`/products?category=${category}`}
              className={`group relative overflow-hidden rounded-2xl bg-gradient-to-br ${categoryStyles[index % categoryStyles.length]} p-6 text-white shadow-md transition hover:-translate-y-1 hover:shadow-xl`}
            >
              <p className="text-lg font-bold">{category}</p>
              <p className="mt-6 text-sm font-medium text-white/80 transition group-hover:text-white">Explore →</p>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">Featured products</h2>
            <p className="mt-1 text-sm text-slate-500">Fresh picks from our sellers.</p>
          </div>
          <Link to="/products" className="text-sm font-semibold text-indigo-600 hover:text-indigo-500">View all →</Link>
        </div>

        <Alert>{error}</Alert>

        {loading ? (
          <ProductSkeleton count={4} />
        ) : (
          data && (data.products.length === 0 ? (
            <EmptyState title="No products yet" description="Check back soon for new arrivals." />
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
              {data.products.slice(0, 8).map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          ))
        )}
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        {features.map((feature) => (
          <div key={feature.title} className="rounded-2xl bg-white p-6 ring-1 ring-slate-200">
            <div className="h-10 w-10 rounded-xl bg-indigo-100" />
            <h3 className="mt-4 font-semibold text-slate-900">{feature.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-500">{feature.text}</p>
          </div>
        ))}
      </section>

      <section className="rounded-3xl bg-slate-900 px-6 py-12 text-center text-white sm:px-12">
        <h2 className="text-2xl font-bold sm:text-3xl">Have products to sell?</h2>
        <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-slate-300">
          Create a seller account, get approved by our team, and start listing your products today.
        </p>
        <Link to="/signup" className={`${primaryLink} mt-8`}>Create a seller account</Link>
      </section>
    </div>
  )
}
