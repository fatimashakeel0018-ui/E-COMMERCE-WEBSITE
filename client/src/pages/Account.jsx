import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { getProduct } from '@shared/products.js'
import { formatPKR } from '@shared/pricing.js'
import { btn } from '../components/ui'
import { useAuth } from '../context/AuthContext'
import { useWishlist } from '../context/WishlistContext'
import { api, readOrders } from '../lib/api'

const tabs = [
  { id: 'profile', label: 'Profile' },
  { id: 'orders', label: 'My Orders' },
  { id: 'wishlist', label: 'Wishlist' },
]

export default function Account() {
  const { user, token, logout } = useAuth()
  const { ids, toggle } = useWishlist()
  const [params, setParams] = useSearchParams()
  const tab = params.get('tab') || 'profile'
  const [orders, setOrders] = useState([])

  useEffect(() => {
    const local = readOrders()
    if (!user) {
      setOrders(local)
      return undefined
    }
    let ignore = false
    api('/api/orders', { token })
      .then((data) => { if (!ignore) setOrders(data) })
      .catch(() => {
        if (!ignore) setOrders(local.filter((order) => order.customer?.email === user.email || order.userId === user.id))
      })
    return () => { ignore = true }
  }, [user, token])

  const saved = ids.map((id) => getProduct(id)).filter(Boolean)

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 md:px-6">
      <h1 className="font-display text-5xl">Your account</h1>
      <div className="mt-6 flex flex-wrap gap-2">
        {tabs.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setParams({ tab: item.id })}
            className={`rounded-full px-4 py-2 text-sm ${tab === item.id ? 'bg-plum text-cream' : 'bg-white'}`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {tab === 'profile' ? (
        <section className="mt-8 rounded-[1.8rem] bg-white p-6">
          {user ? (
            <>
              <p className="font-display text-3xl">{user.name}</p>
              <p className="mt-2 text-ink/70">{user.email}</p>
              <button type="button" onClick={logout} className={`${btn.line} mt-6`}>Logout</button>
            </>
          ) : (
            <>
              <p className="text-ink/75">Browse, save and check out without an account. Sign in to keep orders with your profile.</p>
              <div className="mt-6 flex gap-3">
                <Link to="/login" className={btn.solid}>Login</Link>
                <Link to="/register" className={btn.line}>Sign up</Link>
              </div>
            </>
          )}
        </section>
      ) : null}

      {tab === 'orders' ? (
        <section className="mt-8 space-y-4">
          {orders.length === 0 ? <p className="text-ink/70">No orders yet.</p> : orders.map((order) => (
            <article key={order.id} className="rounded-[1.5rem] bg-white p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="font-display text-2xl">{order.id}</h2>
                <p>{formatPKR(order.total)}</p>
              </div>
              <p className="mt-1 text-sm text-ink/60">{order.estimatedDelivery}</p>
              <ul className="mt-3 text-sm text-ink/80">
                {order.items.map((item) => (
                  <li key={`${order.id}-${item.productId}-${item.size}-${item.color}`}>
                    {item.name} × {item.quantity}
                  </li>
                ))}
              </ul>
              <Link to={`/order/${order.id}`} state={{ order }} className="mt-3 inline-block text-sm uppercase tracking-[0.14em] text-plum">
                View order
              </Link>
            </article>
          ))}
        </section>
      ) : null}

      {tab === 'wishlist' ? (
        <section className="mt-8 grid gap-4 sm:grid-cols-2">
          {saved.length === 0 ? <p className="text-ink/70">Your wishlist is empty.</p> : saved.map((product) => (
            <article key={product.id} className="flex gap-4 rounded-[1.4rem] bg-white p-4">
              <img src={product.images[0]} alt="" className="h-28 w-20 rounded-xl object-cover" />
              <div>
                <Link to={`/product/${product.id}`} className="font-display text-2xl">{product.name}</Link>
                <p className="text-sm">{formatPKR(product.price)}</p>
                <button type="button" onClick={() => toggle(product.id, product.name)} className="mt-3 text-sm text-plum">Remove</button>
              </div>
            </article>
          ))}
        </section>
      ) : null}
    </div>
  )
}
