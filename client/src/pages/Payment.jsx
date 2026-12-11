import { Banknote, CreditCard, Smartphone, Wallet } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { formatPKR } from '@shared/pricing.js'
import { btn } from '../components/ui'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import { api, saveOrderLocally } from '../lib/api'
import { BUY_NOW_KEY, CHECKOUT_KEY, readSession } from '../lib/checkout'

const methods = [
  { id: 'cod', title: 'Cash on Delivery', copy: 'Pay in cash when the order arrives at your door.', icon: Banknote },
  { id: 'card', title: 'Credit / Debit Card', copy: 'Demo mode. No card number is collected or stored.', icon: CreditCard },
  { id: 'easypaisa', title: 'Easypaisa', copy: 'Demo wallet. No live charge is made.', icon: Smartphone },
  { id: 'jazzcash', title: 'JazzCash', copy: 'Demo wallet. No live charge is made.', icon: Wallet },
]

export default function Payment() {
  const draft = readSession(CHECKOUT_KEY)
  const navigate = useNavigate()
  const { token } = useAuth()
  const cart = useCart()
  const [method, setMethod] = useState('cod')
  const [confirmed, setConfirmed] = useState(false)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  if (!draft?.items?.length) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-24 text-center">
        <h1 className="font-display text-5xl">Add your details first.</h1>
        <Link to="/checkout" className={`${btn.solid} mt-8`}>Go to checkout</Link>
      </div>
    )
  }

  async function placeOrder() {
    if (!confirmed) {
      setError('Confirm the demo payment to place the order.')
      return
    }
    setBusy(true)
    setError('')
    try {
      const order = await api('/api/orders', {
        method: 'POST',
        token,
        body: {
          customer: draft.customer,
          items: draft.items,
          paymentMethod: method,
        },
      })
      saveOrderLocally(order)
      if (draft.source === 'cart') cart.clear()
      sessionStorage.removeItem(BUY_NOW_KEY)
      sessionStorage.removeItem(CHECKOUT_KEY)
      navigate(`/order/${order.id}`, { state: { order } })
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  const selected = methods.find((item) => item.id === method)

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 md:px-6">
      <p className="text-xs uppercase tracking-[0.28em] text-plum/60">Payment</p>
      <h1 className="mt-2 font-display text-5xl">How would you like to pay?</h1>
      <p className="mt-3 text-ink/70">
        Order total <span className="font-medium text-ink">{formatPKR(draft.total)}</span>. Card and wallet options run in demo mode only.
      </p>
      <div className="mt-8 grid gap-3">
        {methods.map((item) => {
          const Icon = item.icon
          const active = method === item.id
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => { setMethod(item.id); setConfirmed(false); setError('') }}
              className={`flex items-start gap-4 rounded-[1.4rem] border p-5 text-left transition ${active ? 'border-plum bg-white' : 'border-transparent bg-white/70'}`}
            >
              <span className="grid h-11 w-11 place-items-center rounded-full bg-blush text-plum"><Icon size={18} /></span>
              <span>
                <span className="block font-medium">{item.title}</span>
                <span className="mt-1 block text-sm text-ink/65">{item.copy}</span>
              </span>
            </button>
          )
        })}
      </div>
      <div className="mt-6 rounded-[1.4rem] bg-lavender/50 p-5">
        <p className="font-display text-2xl">{selected.title} confirmation</p>
        <p className="mt-2 text-sm leading-6 text-ink/75">
          This is a simulated payment. VELORA does not send or save card numbers, wallet PINs, or other payment credentials. A live gateway would use the provider’s secure sandbox.
        </p>
        <label className="mt-4 flex items-center gap-3 text-sm">
          <input type="checkbox" checked={confirmed} onChange={(event) => setConfirmed(event.target.checked)} />
          I confirm this demo {selected.title} payment of {formatPKR(draft.total)}.
        </label>
      </div>
      {error ? <p className="mt-4 text-sm text-plum">{error}</p> : null}
      <button type="button" onClick={placeOrder} disabled={busy} className={`${btn.solid} mt-6`}>
        {busy ? 'Placing order…' : 'Place Order'}
      </button>
    </div>
  )
}
