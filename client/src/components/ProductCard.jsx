import { Heart, ShoppingBag } from 'lucide-react'
import { Link } from 'react-router-dom'
import { categoryLabel } from '@shared/products.js'
import { formatPKR } from '@shared/pricing.js'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import Stars from './Stars'

export default function ProductCard({ product }) {
  const { addItem } = useCart()
  const { has, toggle } = useWishlist()
  const saved = has(product.id)

  function add(event) {
    event.preventDefault()
    addItem({
      productId: product.id,
      size: product.sizes[0] || null,
      color: product.colors[0]?.name || null,
      quantity: 1,
    })
  }

  return (
    <article className="group">
      <div className="relative aspect-[3/4] overflow-hidden rounded-[1.6rem] bg-blush">
        <Link to={`/product/${product.id}`} className="block h-full">
          <img
            src={product.images[0]}
            alt={product.name}
            className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
          />
        </Link>
        {product.offer ? (
          <span className="absolute left-3 top-3 rounded-full bg-peach px-3 py-1 text-[11px] uppercase tracking-[0.16em] text-ink">
            Offer
          </span>
        ) : null}
        <button
          type="button"
          aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}
          onClick={() => toggle(product.id, product.name)}
          className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-cream/90 text-plum shadow-sm transition hover:bg-white"
        >
          <Heart size={18} className={saved ? 'fill-plum' : ''} />
        </button>
        <div className="absolute inset-x-3 bottom-3 flex translate-y-2 gap-2 opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 max-sm:translate-y-0 max-sm:opacity-100">
          <button type="button" onClick={add} className="flex flex-1 items-center justify-center gap-2 rounded-full bg-plum py-2.5 text-xs uppercase tracking-[0.14em] text-cream">
            <ShoppingBag size={14} /> Add to Cart
          </button>
          <Link to={`/product/${product.id}`} className="rounded-full bg-cream px-4 py-2.5 text-xs uppercase tracking-[0.14em] text-plum">
            Details
          </Link>
        </div>
      </div>
      <div className="px-1 pt-4">
        <p className="text-[11px] uppercase tracking-[0.22em] text-plum/60">{categoryLabel[product.category]}</p>
        <Link to={`/product/${product.id}`} className="mt-1 block font-display text-xl text-ink">
          {product.name}
        </Link>
        <div className="mt-2 flex items-center justify-between gap-3">
          <Stars value={product.rating} />
          <p className="text-sm">
            {product.compareAt ? (
              <span className="mr-2 text-ink/40 line-through">{formatPKR(product.compareAt)}</span>
            ) : null}
            <span className="font-medium">{formatPKR(product.price)}</span>
          </p>
        </div>
      </div>
    </article>
  )
}
