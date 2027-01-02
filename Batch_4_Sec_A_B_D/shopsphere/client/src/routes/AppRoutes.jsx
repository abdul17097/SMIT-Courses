import { Route, Routes } from 'react-router'
import ProtectedRoute from '../components/ProtectedRoute.jsx'
import GuestRoute from '../components/GuestRoute.jsx'
import PublicLayout from '../layouts/PublicLayout.jsx'
import AuthLayout from '../layouts/AuthLayout.jsx'
import DashboardLayout from '../layouts/DashboardLayout.jsx'
import { ROLES } from '../config/roles.js'
import Login from '../pages/auth/Login.jsx'
import Signup from '../pages/auth/Signup.jsx'
import Home from '../pages/shop/Home.jsx'
import Products from '../pages/shop/Products.jsx'
import ProductDetail from '../pages/shop/ProductDetail.jsx'
import Cart from '../pages/shop/Cart.jsx'
import Checkout from '../pages/shop/Checkout.jsx'
import MyOrders from '../pages/shop/MyOrders.jsx'
import ManagerDashboard from '../pages/manager/Dashboard.jsx'
import ManagerProducts from '../pages/manager/Products.jsx'
import AddProduct from '../pages/manager/AddProduct.jsx'
import ManagerOrders from '../pages/manager/Orders.jsx'
import AdminDashboard from '../pages/admin/Dashboard.jsx'
import AdminSellers from '../pages/admin/Sellers.jsx'
import AdminProducts from '../pages/admin/Products.jsx'
import NotFound from '../pages/NotFound.jsx'

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<GuestRoute />}>
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
        </Route>
      </Route>

      <Route element={<PublicLayout />}>
        <Route index element={<Home />} />
        <Route path="products" element={<Products />} />
        <Route path="products/:id" element={<ProductDetail />} />
        <Route path="cart" element={<Cart />} />

        <Route element={<ProtectedRoute allowedRoles={[ROLES.BUYER]} />}>
          <Route path="checkout" element={<Checkout />} />
          <Route path="orders" element={<MyOrders />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute allowedRoles={[ROLES.SELLER]} />}>
        <Route path="manager" element={<DashboardLayout />}>
          <Route index element={<ManagerDashboard />} />
          <Route path="products" element={<ManagerProducts />} />
          <Route path="products/new" element={<AddProduct />} />
          <Route path="orders" element={<ManagerOrders />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute allowedRoles={[ROLES.ADMIN]} />}>
        <Route path="admin" element={<DashboardLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="sellers" element={<AdminSellers />} />
          <Route path="products" element={<AdminProducts />} />
        </Route>
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
