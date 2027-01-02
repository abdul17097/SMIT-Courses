import { Link } from 'react-router'
import { useCart } from '../../context/CartContext.jsx'
import EmptyState from '../../components/EmptyState.jsx'
import PageHeader from '../../components/PageHeader.jsx'
import { formatPrice } from '../../utils/helpers.js'

const qtyButtonClass =
  'px-3 py-1.5 text-slate-600 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40'

export default function Cart() {
  const { items, subtotal, updateQuantity, removeItem } = useCart()

  if (items.length === 0) {
    return (
      <>
        <PageHeader title="Your cart" />
        <EmptyState
          title="Your cart is empty"
          description="Browse the shop and add something you like."
          action={
            <Link to="/" className="rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500">
              Continue shopping
            </Link>
          }
        />
      </>
    )
  }

  return (
    <>
      <PageHeader title="Your cart" description={`${items.length} item(s)`} />

      <div className="grid gap-8 lg:grid-cols-3">
        <ul className="divide-y divide-slate-200 rounded-xl bg-white shadow-sm ring-1 ring-slate-200 lg:col-span-2">
          {items.map((item) => (
            <li key={item.productId} className="flex gap-4 p-4">
              <div className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-lg bg-slate-100">
                {item.imageUrl && <img src={item.imageUrl} alt={item.name} className="h-full w-full object-cover" />}
              </div>

              <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-semibold text-slate-900">{item.name}</p>
                  <p className="text-sm text-slate-500">{formatPrice(item.price)}</p>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <div className="flex items-center rounded-lg ring-1 ring-slate-300">
                    <button
                      type="button"
                      className={qtyButtonClass}
                      disabled={item.quantity <= 1}
                      onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                    >
                      −
                    </button>
                    <span className="min-w-10 text-center text-sm font-medium">{item.quantity}</span>
                    <button
                      type="button"
                      className={qtyButtonClass}
                      disabled={item.quantity >= item.stock}
                      onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>
                  <p className="w-24 text-right font-semibold text-slate-900">{formatPrice(item.price * item.quantity)}</p>
                  <button
                    type="button"
                    className="text-sm font-medium text-rose-600 hover:text-rose-500"
                    onClick={() => removeItem(item.productId)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <aside className="h-fit rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <h2 className="text-lg font-semibold text-slate-900">Order summary</h2>
          <div className="mt-4 flex justify-between text-sm text-slate-600">
            <span>Subtotal</span>
            <span className="font-semibold text-slate-900">{formatPrice(subtotal)}</span>
          </div>
          <p className="mt-2 text-xs text-slate-400">Payment: cash on delivery.</p>
          <Link
            to="/checkout"
            className="mt-6 block rounded-lg bg-indigo-600 px-4 py-2.5 text-center text-sm font-semibold text-white shadow-sm hover:bg-indigo-500"
          >
            Proceed to checkout
          </Link>
        </aside>
      </div>
    </>
  )
}
