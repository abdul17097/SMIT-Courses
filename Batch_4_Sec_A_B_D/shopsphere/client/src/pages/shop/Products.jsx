import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router'
import useAsync from '../../hooks/useAsync.js'
import * as productService from '../../services/productService.js'
import { CATEGORIES } from '../../config/constants.js'
import Alert from '../../components/Alert.jsx'
import EmptyState from '../../components/EmptyState.jsx'
import PageHeader from '../../components/PageHeader.jsx'
import Pagination from '../../components/Pagination.jsx'
import ProductCard from '../../components/ProductCard.jsx'
import ProductSkeleton from '../../components/ProductSkeleton.jsx'
import { inputClass } from '../../components/FormField.jsx'

const SEARCH_DEBOUNCE_MS = 1000

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams()
  const search = searchParams.get('search') ?? ''
  const category = searchParams.get('category') ?? ''
  const page = Number(searchParams.get('page')) || 1
  const [draftSearch, setDraftSearch] = useState(search)

  const { data, error, loading } = useAsync(
    () => productService.getProducts({ search, category, page }),
    [search, category, page]
  )

  useEffect(() => {
    const trimmed = draftSearch.trim()
    if (trimmed === search) return

    const timer = setTimeout(() => {
      setSearchParams((prev) => {
        const next = new URLSearchParams(prev)
        if (trimmed) next.set('search', trimmed)
        else next.delete('search')
        next.delete('page')
        return next
      })
    }, SEARCH_DEBOUNCE_MS)

    return () => clearTimeout(timer)
  }, [draftSearch, search, setSearchParams])

  const updateQuery = (changes) => {
    const next = { search, category, page, ...changes }
    const params = Object.fromEntries(
      Object.entries(next).filter(([key, value]) => value && !(key === 'page' && value === 1))
    )
    setSearchParams(params)
  }

  return (
    <>
      <PageHeader
        title={category || 'All products'}
        description={category ? `Browse ${category.toLowerCase()} from our sellers.` : 'Browse everything our sellers offer.'}
      />

      <div className="mb-8 grid gap-3 rounded-2xl bg-white p-3 shadow-sm ring-1 ring-slate-200 sm:grid-cols-[1fr_200px]">
        <input
          type="search"
          className={`${inputClass} border-transparent shadow-none focus:ring-0`}
          placeholder="Search products as you type"
          value={draftSearch}
          onChange={(e) => setDraftSearch(e.target.value)}
        />
        <select
          className={`${inputClass} border-transparent shadow-none focus:ring-0`}
          value={category}
          onChange={(e) => updateQuery({ category: e.target.value, page: 1 })}
        >
          <option value="">All categories</option>
          {CATEGORIES.map((item) => (
            <option key={item} value={item}>{item}</option>
          ))}
        </select>
      </div>

      <Alert>{error}</Alert>

      {loading ? (
        <ProductSkeleton />
      ) : (
        data && (data.products.length === 0 ? (
          <EmptyState title="No products found" description="Try a different search or category." />
        ) : (
          <>
            <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
              {data.products.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
            <Pagination page={data.page} totalPages={data.totalPages} onPageChange={(p) => updateQuery({ page: p })} />
          </>
        ))
      )}
    </>
  )
}
