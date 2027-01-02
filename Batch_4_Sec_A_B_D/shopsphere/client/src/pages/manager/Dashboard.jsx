import { Link } from 'react-router'
import useAsync from '../../hooks/useAsync.js'
import * as productService from '../../services/productService.js'
import * as orderService from '../../services/orderService.js'
import Alert from '../../components/Alert.jsx'
import Button from '../../components/Button.jsx'
import PageHeader from '../../components/PageHeader.jsx'
import Spinner from '../../components/Spinner.jsx'
import StatCard from '../../components/StatCard.jsx'
import StatusBadge from '../../components/StatusBadge.jsx'
import { formatDate, formatPrice } from '../../utils/helpers.js'

export default function ManagerDashboard() {
  const { data, error, loading } = useAsync(async () => {
    const [products, orders] = await Promise.all([
      productService.getSellerProducts({ page: 1 }),
      orderService.getSellerOrders(),
    ])
    return { productTotal: products.total, orders: orders.orders }
  }, [])

  const pending = data?.orders.filter((order) => order.status === 'pending').length ?? 0
  const sales = data?.orders
    .filter((order) => order.status !== 'cancelled')
    .reduce((sum, order) => sum + order.totalAmount, 0) ?? 0

  return (
    <>
      <PageHeader
        title="Manager dashboard"
        description="An overview of your store."
        action={
          <Link to="/manager/products/new">
            <Button>Add product</Button>
          </Link>
        }
      />

      <Alert>{error}</Alert>
      {loading && <Spinner />}

      {data && (
        <>
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            <StatCard label="Products" value={data.productTotal} />
            <StatCard label="Orders" value={data.orders.length} />
            <StatCard label="Pending" value={pending} hint="Waiting to ship" />
            <StatCard label="Sales" value={formatPrice(sales)} hint="Excluding cancelled" />
          </div>

          <section className="mt-8">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-900">Recent orders</h2>
              <Link to="/manager/orders" className="text-sm font-medium text-indigo-600 hover:text-indigo-500">View all</Link>
            </div>
            <div className="overflow-x-auto rounded-xl bg-white shadow-sm ring-1 ring-slate-200">
              <table className="min-w-full divide-y divide-slate-200 text-sm">
                <thead className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-4 py-3">Buyer</th>
                    <th className="px-4 py-3">Total</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {data.orders.slice(0, 5).map((order) => (
                    <tr key={order._id}>
                      <td className="px-4 py-3 font-medium text-slate-900">{order.buyer?.name}</td>
                      <td className="px-4 py-3">{formatPrice(order.totalAmount)}</td>
                      <td className="px-4 py-3"><StatusBadge status={order.status} /></td>
                      <td className="px-4 py-3 text-slate-500">{formatDate(order.createdAt)}</td>
                    </tr>
                  ))}
                  {data.orders.length === 0 && (
                    <tr>
                      <td colSpan={4} className="px-4 py-8 text-center text-slate-500">No orders yet.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        </>
      )}
    </>
  )
}
