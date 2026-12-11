import { Route, Routes, useLocation } from 'react-router-dom'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import ScrollToTop from './components/ScrollToTop'
import { useCart } from './context/CartContext'
import { useWishlist } from './context/WishlistContext'
import About from './pages/About'
import Account from './pages/Account'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import Contact from './pages/Contact'
import Home from './pages/Home'
import Login from './pages/Login'
import OrderSuccess from './pages/OrderSuccess'
import Payment from './pages/Payment'
import Product from './pages/Product'
import Register from './pages/Register'
import Shop from './pages/Shop'

function Toast() {
  const { toast: cartToast } = useCart()
  const { toast: wishToast } = useWishlist()
  const message = cartToast || wishToast
  if (!message) return null
  return (
    <div className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-full bg-ink px-5 py-3 text-sm text-cream shadow-lg">
      {message}
    </div>
  )
}

export default function App() {
  const location = useLocation()
  return (
    <div className="min-h-screen bg-cream text-ink">
      <ScrollToTop />
      <Navbar />
      <main key={location.pathname} className="rise">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/product/:id" element={<Product />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/payment" element={<Payment />} />
          <Route path="/order/:id" element={<OrderSuccess />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/account" element={<Account />} />
        </Routes>
      </main>
      <Footer />
      <Toast />
    </div>
  )
}
