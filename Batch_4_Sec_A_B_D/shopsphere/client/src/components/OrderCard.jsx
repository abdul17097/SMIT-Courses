import StatusBadge from './StatusBadge.jsx'
import { formatDate, formatPrice } from '../utils/helpers.js'

export default function OrderCard({ checkout }) {
  return (
    <article className="overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-slate-200">
      <header className="flex flex-col gap-3 border-b border-slate-100 bg-slate-50 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-mono text-xs text-slate-500">Order #{checkout._id.slice(-6).toUpperCase()}</p>
          <p className="text-sm text-slate-500">{formatDate(checkout.createdAt)}</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <StatusBadge status={checkout.status} />
          <span className="font-semibold text-slate-900">{formatPrice(checkout.totalAmount)}</span>
        </div>
      </header>

      <ul className="divide-y divide-slate-100">
        {checkout.orders.map((order) => (
          <li key={order._id} className="px-5 py-4">
            <div className="flex items-center justify-between gap-3">
              <p className="font-medium text-slate-900">{order.seller?.storeName || order.seller?.name}</p>
              <StatusBadge status={order.status} />
            </div>
            <ul className="mt-2 space-y-1 text-sm text-slate-600">
              {order.items.map((item) => (
                <li key={item._id} className="flex justify-between gap-3">
                  <span>{item.name} × {item.quantity}</span>
                  <span>{formatPrice(item.price * item.quantity)}</span>
                </li>
              ))}
            </ul>
            <div className="mt-3 flex flex-col gap-1 text-sm sm:flex-row sm:justify-between">
              <span className="text-slate-500">
                {order.trackingNumber ? `Tracking: ${order.trackingNumber}` : 'Tracking not added yet'}
              </span>
              <span className="font-semibold text-slate-900">{formatPrice(order.totalAmount)}</span>
            </div>
          </li>
        ))}
      </ul>
    </article>
  )
}
