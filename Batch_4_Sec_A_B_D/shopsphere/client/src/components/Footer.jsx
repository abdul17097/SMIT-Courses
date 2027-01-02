import { Link } from 'react-router'
import { CATEGORIES } from '../config/constants.js'

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <p className="text-lg font-bold text-indigo-600">ShopSphere</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-slate-500">
            A marketplace for home essentials, with products from independent sellers and one simple checkout.
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold text-slate-900">Categories</p>
          <ul className="mt-3 grid grid-cols-2 gap-2 text-sm text-slate-500">
            {CATEGORIES.map((category) => (
              <li key={category}>
                <Link to={`/products?category=${category}`} className="hover:text-indigo-600">{category}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold text-slate-900">Account</p>
          <ul className="mt-3 space-y-2 text-sm text-slate-500">
            <li><Link to="/cart" className="hover:text-indigo-600">Cart</Link></li>
            <li><Link to="/orders" className="hover:text-indigo-600">My orders</Link></li>
            <li><Link to="/signup" className="hover:text-indigo-600">Become a seller</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-100 px-4 py-6 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} ShopSphere. All rights reserved.
      </div>
    </footer>
  )
}
