import { useSearchParams } from 'react-router'
import useAsync from '../../hooks/useAsync.js'
import * as productService from '../../services/productService.js'
import Alert from '../../components/Alert.jsx'
import EmptyState from '../../components/EmptyState.jsx'
import PageHeader from '../../components/PageHeader.jsx'
import Pagination from '../../components/Pagination.jsx'
import Spinner from '../../components/Spinner.jsx'
import { formatPrice } from '../../utils/helpers.js'

export default function AdminProducts() {
  const [searchParams, setSearchParams] = useSearchParams()
  const page = Number(searchParams.get('page')) || 1

  const { data, error, loading } = useAsync(() => productService.getAllProductsForAdmin({ page }), [page])

  return (
    <>
      <PageHeader title="All products" description="Every product on the platform, with its seller." />

      <Alert>{error}</Alert>
      {loading && <Spinner />}

      {data && (data.products.length === 0 ? (
        <EmptyState title="No products yet" />
      ) : (
        <>
          <div className="overflow-x-auto rounded-xl bg-white shadow-sm ring-1 ring-slate-200">
            <table className="min-w-full divide-y divide-slate-200 text-sm">
              <thead className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-4 py-3">Product</th>
                  <th className="px-4 py-3">Seller</th>
                  <th className="px-4 py-3">Price</th>
                  <th className="px-4 py-3">Stock</th>
                  <th className="px-4 py-3">Visibility</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {data.products.map((product) => (
                  <tr key={product._id}>
                    <td className="px-4 py-3">
                      <p className="font-medium text-slate-900">{product.name}</p>
                      <p className="text-xs text-slate-500">{product.category}</p>
                    </td>
                    <td className="px-4 py-3">
                      <p className="font-medium text-slate-900">{product.seller?.storeName || product.seller?.name}</p>
                      <p className="text-xs text-slate-500">{product.seller?.email}</p>
                      {product.seller?.isBlocked && <p className="text-xs font-medium text-rose-600">Blocked</p>}
                      {product.seller && !product.seller.isApproved && <p className="text-xs font-medium text-amber-600">Not approved</p>}
                    </td>
                    <td className="px-4 py-3">{formatPrice(product.price)}</td>
                    <td className="px-4 py-3">{product.stock}</td>
                    <td className="px-4 py-3">
                      <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${
                        product.isActive ? 'bg-emerald-50 text-emerald-700 ring-emerald-200' : 'bg-slate-100 text-slate-600 ring-slate-200'
                      }`}>
                        {product.isActive ? 'Active' : 'Hidden'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Pagination page={data.page} totalPages={data.totalPages} onPageChange={(p) => setSearchParams({ page: p })} />
        </>
      ))}
    </>
  )
}
