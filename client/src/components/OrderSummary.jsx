import { formatPKR } from '@shared/pricing.js'
import { categoryLabel } from '@shared/products.js'

export default function OrderSummary({ items, subtotal, delivery, total }) {
  return (
    <aside className="rounded-[1.8rem] bg-white p-6 shadow-[0_20px_60px_rgb(72_36_61_/_0.06)]">
      <h2 className="font-display text-3xl">Order summary</h2>
      <ul className="mt-5 divide-y divide-plum/10">
        {items.map((item) => (
          <li key={item.lineId || `${item.productId}-${item.size}-${item.color}`} className="flex gap-3 py-4">
            <img src={item.image} alt="" className="h-20 w-16 rounded-xl object-cover" />
            <div className="flex-1">
              <p className="font-medium">{item.name}</p>
              <p className="text-sm text-ink/60">
                {item.category ? `${categoryLabel[item.category] || ''} · ` : ''}
                Qty {item.quantity}
                {item.size ? ` · Size ${item.size}` : ''}
                {item.color ? ` · ${item.color}` : ''}
              </p>
            </div>
            <p className="text-sm">{formatPKR(item.price * item.quantity)}</p>
          </li>
        ))}
      </ul>
      <dl className="mt-2 space-y-2 text-sm">
        <div className="flex justify-between"><dt>Subtotal</dt><dd>{formatPKR(subtotal)}</dd></div>
        <div className="flex justify-between"><dt>Delivery</dt><dd>{delivery === 0 ? 'Free' : formatPKR(delivery)}</dd></div>
        <div className="flex justify-between border-t border-plum/10 pt-3 font-display text-2xl">
          <dt>Total</dt><dd>{formatPKR(total)}</dd>
        </div>
      </dl>
      <p className="mt-3 text-xs text-ink/50">Delivery is PKR 250 under PKR 5,000, and free above that.</p>
    </aside>
  )
}
