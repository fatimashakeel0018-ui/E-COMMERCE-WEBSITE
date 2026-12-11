import { useEffect, useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import { formatPKR } from '@shared/pricing.js'
import { btn } from '../components/ui'
import { api, readOrders } from '../lib/api'

const methodLabel = {
  cod: 'Cash on Delivery',
  card: 'Credit / Debit Card (demo)',
  easypaisa: 'Easypaisa (demo)',
  jazzcash: 'JazzCash (demo)',
}

export default function OrderSuccess() {
  const { id } = useParams()
  const location = useLocation()
  const [order, setOrder] = useState(location.state?.order || readOrders().find((item) => item.id === id) || null)

  useEffect(() => {
    if (order) return undefined
    let ignore = false
    api(`/api/orders/${id}`).then((data) => {
      if (!ignore) setOrder(data)
    }).catch(() => {})
    return () => { ignore = true }
  }, [id, order])

  if (!order) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-24 text-center">
        <h1 className="font-display text-5xl">We could not find that order.</h1>
        <Link to="/shop" className={`${btn.solid} mt-8`}>Continue Shopping</Link>
      </div>
    )
  }

  const { customer } = order

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 md:px-6">
      <p className="text-xs uppercase tracking-[0.28em] text-peach">Order successful</p>
      <h1 className="mt-3 font-display text-5xl text-plum md:text-6xl">Your order is confirmed.</h1>
      <p className="mt-4 text-lg text-ink/75">Thank you, {customer.fullName}. A note is on its way to {customer.email}.</p>
      <div className="mt-8 rounded-[1.8rem] bg-white p-6">
        <p className="text-xs uppercase tracking-[0.2em] text-plum/60">Order ID</p>
        <p className="mt-1 font-display text-3xl">{order.id}</p>
        <p className="mt-4 text-sm">Payment: {methodLabel[order.paymentMethod] || order.paymentMethod}</p>
        <p className="mt-1 text-sm">Estimated delivery: {order.estimatedDelivery}</p>
        <h2 className="mt-8 font-display text-2xl">Purchased pieces</h2>
        <ul className="mt-3 divide-y divide-plum/10">
          {order.items.map((item) => (
            <li key={`${item.productId}-${item.size}-${item.color}`} className="flex gap-3 py-3">
              <img src={item.image} alt="" className="h-16 w-14 rounded-xl object-cover" />
              <div className="flex-1">
                <p>{item.name}</p>
                <p className="text-sm text-ink/60">
                  Qty {item.quantity}{item.size ? ` · Size ${item.size}` : ''}{item.color ? ` · ${item.color}` : ''}
                </p>
              </div>
              <p className="text-sm">{formatPKR(item.price * item.quantity)}</p>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-right font-display text-3xl">{formatPKR(order.total)}</p>
        <h2 className="mt-8 font-display text-2xl">Delivery address</h2>
        <p className="mt-2 text-sm leading-6 text-ink/80">
          {customer.fullName}<br />
          {customer.address}<br />
          {customer.city} {customer.postalCode}<br />
          {customer.phone}<br />
          {customer.email}
          {customer.instructions ? <><br />Note: {customer.instructions}</> : null}
        </p>
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link to="/shop" className={btn.solid}>Continue Shopping</Link>
        <Link to="/account?tab=orders" className={btn.line}>View My Orders</Link>
      </div>
    </div>
  )
}
