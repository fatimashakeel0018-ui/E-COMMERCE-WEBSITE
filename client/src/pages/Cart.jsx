import { Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { formatPKR } from '@shared/pricing.js'
import OrderSummary from '../components/OrderSummary'
import QtySelector from '../components/QtySelector'
import { btn } from '../components/ui'
import { useCart } from '../context/CartContext'
import { getProduct } from '@shared/products.js'

export default function Cart() {
  const cart = useCart()

  if (cart.items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-24 text-center">
        <p className="text-xs uppercase tracking-[0.28em] text-plum/60">Your bag</p>
        <h1 className="mt-3 font-display text-5xl">The bag is empty.</h1>
        <p className="mt-4 text-ink/70">Twelve pieces are waiting in the edit.</p>
        <Link to="/shop" className={`${btn.solid} mt-8`}>Continue Shopping</Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 md:px-6">
      <h1 className="font-display text-5xl">Shopping bag</h1>
      <p className="mt-2 text-sm text-ink/60">{cart.count} {cart.count === 1 ? 'item' : 'items'}</p>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1.4fr_0.8fr]">
        <ul className="space-y-4">
          {cart.items.map((item) => {
            const product = getProduct(item.productId)
            return (
              <li key={item.lineId} className="flex gap-4 rounded-[1.5rem] bg-white p-4">
                <img src={item.image} alt={item.name} className="h-32 w-24 rounded-2xl object-cover" />
                <div className="flex flex-1 flex-col">
                  <div className="flex justify-between gap-3">
                    <div>
                      <p className="font-display text-2xl">{item.name}</p>
                      <p className="text-sm text-ink/60">
                        {formatPKR(item.price)}
                        {item.size ? ` · Size ${item.size}` : ''}
                        {item.color ? ` · ${item.color}` : ''}
                      </p>
                    </div>
                    <button type="button" aria-label={`Remove ${item.name}`} onClick={() => cart.removeItem(item.lineId)} className="text-plum">
                      <Trash2 size={18} />
                    </button>
                  </div>
                  <div className="mt-auto flex items-center justify-between pt-4">
                    <QtySelector value={item.quantity} max={product?.stock || 10} onChange={(value) => cart.updateQty(item.lineId, value)} />
                    <p className="font-medium">{formatPKR(item.price * item.quantity)}</p>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
        <div>
          <OrderSummary items={cart.items} subtotal={cart.subtotal} delivery={cart.delivery} total={cart.total} />
          <div className="mt-4 flex flex-col gap-3">
            <Link to="/checkout" className={btn.solid}>Proceed to Checkout</Link>
            <Link to="/shop" className={btn.line}>Continue Shopping</Link>
          </div>
        </div>
      </div>
    </div>
  )
}
