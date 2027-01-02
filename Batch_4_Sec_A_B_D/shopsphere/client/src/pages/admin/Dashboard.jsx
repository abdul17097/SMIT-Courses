import { Link } from 'react-router'
import useAsync from '../../hooks/useAsync.js'
import * as productService from '../../services/productService.js'
import * as userService from '../../services/userService.js'
import Alert from '../../components/Alert.jsx'
import PageHeader from '../../components/PageHeader.jsx'
import Spinner from '../../components/Spinner.jsx'
import StatCard from '../../components/StatCard.jsx'

export default function AdminDashboard() {
  const { data, error, loading } = useAsync(async () => {
    const [products, sellers] = await Promise.all([
      productService.getAllProductsForAdmin({ page: 1 }),
      userService.getSellers({ status: 'pending' }),
    ])
    return { productTotal: products.total, pendingSellers: sellers.total }
  }, [])

  return (
    <>
      <PageHeader title="Admin dashboard" description="Platform overview and approvals." />

      <Alert>{error}</Alert>
      {loading && <Spinner />}

      {data && (
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
          <StatCard label="Products" value={data.productTotal} hint="All sellers" />
          <StatCard label="Pending sellers" value={data.pendingSellers} hint="Waiting for approval" />
          <div className="flex flex-col justify-center gap-3 rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <Link to="/admin/sellers" className="text-sm font-semibold text-indigo-600 hover:text-indigo-500">Review sellers →</Link>
            <Link to="/admin/products" className="text-sm font-semibold text-indigo-600 hover:text-indigo-500">Browse all products →</Link>
          </div>
        </div>
      )}
    </>
  )
}
