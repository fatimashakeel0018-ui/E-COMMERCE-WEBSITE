import { useMemo, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { summarize } from '@shared/pricing.js'
import OrderSummary from '../components/OrderSummary'
import { btn, Field } from '../components/ui'
import { useCart } from '../context/CartContext'
import { BUY_NOW_KEY, CHECKOUT_KEY, readSession, validateCustomer } from '../lib/checkout'

const empty = {
  fullName: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  postalCode: '',
  instructions: '',
}

export default function Checkout() {
  const [params] = useSearchParams()
  const buyNow = params.get('mode') === 'buy'
  const cart = useCart()
  const navigate = useNavigate()
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})

  const items = useMemo(() => {
    if (buyNow) return readSession(BUY_NOW_KEY)?.items || []
    return cart.items
  }, [buyNow, cart.items])

  const totals = summarize(items)

  function update(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
  }

  function submit(event) {
    event.preventDefault()
    const result = validateCustomer(form)
    setErrors(result.errors)
    if (Object.keys(result.errors).length) return
    sessionStorage.setItem(CHECKOUT_KEY, JSON.stringify({
      customer: result.customer,
      items,
      source: buyNow ? 'buynow' : 'cart',
      ...totals,
    }))
    navigate('/payment')
  }

  if (!items.length) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-24 text-center">
        <h1 className="font-display text-5xl">Nothing to check out.</h1>
        <Link to="/shop" className={`${btn.solid} mt-8`}>Continue Shopping</Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 md:px-6">
      <h1 className="font-display text-5xl">Checkout</h1>
      <p className="mt-2 text-ink/70">Tell us where to send the order. You can check out as a guest.</p>
      <form onSubmit={submit} className="mt-8 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]" noValidate>
        <div className="grid gap-4 rounded-[1.8rem] bg-white p-6 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <Field label="Full name" error={errors.fullName}>
              <input name="fullName" value={form.fullName} onChange={update} className="field" autoComplete="name" />
            </Field>
          </div>
          <Field label="Email address" error={errors.email}>
            <input name="email" type="email" value={form.email} onChange={update} className="field" autoComplete="email" />
          </Field>
          <Field label="Phone number" error={errors.phone}>
            <input name="phone" value={form.phone} onChange={update} className="field" autoComplete="tel" placeholder="03XXXXXXXXX" />
          </Field>
          <div className="sm:col-span-2">
            <Field label="Complete address" error={errors.address}>
              <textarea name="address" value={form.address} onChange={update} className="field min-h-28" autoComplete="street-address" />
            </Field>
          </div>
          <Field label="City" error={errors.city}>
            <input name="city" value={form.city} onChange={update} className="field" autoComplete="address-level2" />
          </Field>
          <Field label="Postal code" error={errors.postalCode}>
            <input name="postalCode" value={form.postalCode} onChange={update} className="field" autoComplete="postal-code" />
          </Field>
          <div className="sm:col-span-2">
            <Field label="Delivery instructions (optional)">
              <textarea name="instructions" value={form.instructions} onChange={update} className="field min-h-24" />
            </Field>
          </div>
          <div className="sm:col-span-2">
            <button type="submit" className={btn.solid}>Continue to payment</button>
          </div>
        </div>
        <OrderSummary items={items} subtotal={totals.subtotal} delivery={totals.delivery} total={totals.total} />
      </form>
    </div>
  )
}
