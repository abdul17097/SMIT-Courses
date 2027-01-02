import { useState } from 'react'
import useAsync from '../../hooks/useAsync.js'
import * as orderService from '../../services/orderService.js'
import Alert from '../../components/Alert.jsx'
import Button from '../../components/Button.jsx'
import EmptyState from '../../components/EmptyState.jsx'
import PageHeader from '../../components/PageHeader.jsx'
import Spinner from '../../components/Spinner.jsx'
import StatusBadge from '../../components/StatusBadge.jsx'
import { inputClass } from '../../components/FormField.jsx'
import { formatDate, formatPrice, getErrorMessage } from '../../utils/helpers.js'

export default function ManagerOrders() {
  const { data, error, loading, reload } = useAsync(
    async () => (await orderService.getSellerOrders()).orders,
    []
  )
  const [shipping, setShipping] = useState(null)
  const [actionError, setActionError] = useState('')
  const [busyId, setBusyId] = useState(null)

  const updateStatus = async (id, payload) => {
    setActionError('')
    setBusyId(id)
    try {
      await orderService.updateOrderStatus(id, payload)
      setShipping(null)
      reload()
    } catch (err) {
      setActionError(getErrorMessage(err))
    } finally {
      setBusyId(null)
    }
  }

  const renderActions = (order) => {
    const busy = busyId === order._id

    if (order.status === 'pending' && shipping?.id === order._id) {
      return (
        <div className="flex w-56 flex-col gap-2">
          <input
            className={inputClass}
            placeholder="Tracking number"
            value={shipping.trackingNumber}
            onChange={(e) => setShipping({ id: order._id, trackingNumber: e.target.value })}
          />
          <div className="flex gap-2">
            <Button
              disabled={busy || !shipping.trackingNumber.trim()}
              onClick={() => updateStatus(order._id, { status: 'shipped', trackingNumber: shipping.trackingNumber.trim() })}
            >
              Confirm
            </Button>
            <Button variant="secondary" onClick={() => setShipping(null)}>Back</Button>
          </div>
        </div>
      )
    }

    if (order.status === 'pending') {
      return (
        <div className="flex gap-2">
          <Button disabled={busy} onClick={() => setShipping({ id: order._id, trackingNumber: '' })}>Ship</Button>
          <Button variant="danger" disabled={busy} onClick={() => updateStatus(order._id, { status: 'cancelled' })}>Cancel</Button>
        </div>
      )
    }

    if (order.status === 'shipped') {
      return (
        <Button disabled={busy} onClick={() => updateStatus(order._id, { status: 'delivered' })}>Mark delivered</Button>
      )
    }

    return <span className="text-sm text-slate-400">No actions</span>
  }

  return (
    <>
      <PageHeader title="Orders" description="Orders placed for your products. Ship and track them here." />

      <Alert>{error}</Alert>
      <Alert>{actionError}</Alert>

      {loading ? (
        <Spinner />
      ) : (
        data && (data.length === 0 ? (
          <EmptyState title="No orders yet" description="Orders for your products will show up here." />
        ) : (
          <div className="overflow-x-auto rounded-xl bg-white shadow-sm ring-1 ring-slate-200">
            <table className="min-w-full divide-y divide-slate-200 text-sm">
              <thead className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-4 py-3">Order</th>
                  <th className="px-4 py-3">Buyer</th>
                  <th className="px-4 py-3">Ship to</th>
                  <th className="px-4 py-3">Items</th>
                  <th className="px-4 py-3">Total</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {data.map((order) => {
                  const address = order.checkout?.shippingAddress
                  return (
                    <tr key={order._id} className="align-top">
                      <td className="px-4 py-3">
                        <p className="font-mono text-xs text-slate-500">#{order._id.slice(-6).toUpperCase()}</p>
                        <p className="text-xs text-slate-400">{formatDate(order.createdAt)}</p>
                      </td>
                      <td className="px-4 py-3">
                        <p className="font-medium text-slate-900">{order.buyer?.name}</p>
                        <p className="text-xs text-slate-500">{order.buyer?.email}</p>
                      </td>
                      <td className="px-4 py-3 text-slate-600">
                        {address && (
                          <>
                            <p>{address.fullName} · {address.phone}</p>
                            <p className="text-xs text-slate-500">{address.address}, {address.city}</p>
                          </>
                        )}
                      </td>
                      <td className="px-4 py-3 text-slate-600">
                        {order.items.map((item) => (
                          <p key={item._id}>{item.name} × {item.quantity}</p>
                        ))}
                      </td>
                      <td className="px-4 py-3 font-semibold text-slate-900">{formatPrice(order.totalAmount)}</td>
                      <td className="px-4 py-3">
                        <StatusBadge status={order.status} />
                        {order.trackingNumber && (
                          <p className="mt-1 text-xs text-slate-500">Tracking: {order.trackingNumber}</p>
                        )}
                      </td>
                      <td className="px-4 py-3">{renderActions(order)}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        ))
      )}
    </>
  )
}
