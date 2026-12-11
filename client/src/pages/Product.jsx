import { Heart } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { categoryLabel, getProduct, relatedProducts } from '@shared/products.js'
import { formatPKR } from '@shared/pricing.js'
import ProductCard from '../components/ProductCard'
import QtySelector from '../components/QtySelector'
import Stars from '../components/Stars'
import { btn } from '../components/ui'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import { BUY_NOW_KEY } from '../lib/checkout'

export default function Product() {
  const { id } = useParams()
  const product = getProduct(id)

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-24 text-center">
        <h1 className="font-display text-5xl">This piece has moved on.</h1>
        <Link to="/shop" className={`${btn.solid} mt-8`}>Back to shop</Link>
      </div>
    )
  }

  return <ProductDetail key={product.id} product={product} />
}

function ProductDetail({ product }) {
  const navigate = useNavigate()
  const { addItem } = useCart()
  const { has, toggle } = useWishlist()
  const [image, setImage] = useState(0)
  const [size, setSize] = useState('')
  const [color, setColor] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [error, setError] = useState('')

  const activeImage = product.images[image] || product.images[0]
  const saved = has(product.id)

  function selectionError() {
    if (product.sizes.length && !size) return 'Select a size.'
    if (product.colors.length && !color) return 'Select a colour.'
    return ''
  }

  function line() {
    return {
      productId: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0],
      category: product.category,
      size: size || null,
      color: color || null,
      quantity,
    }
  }

  function addToCart() {
    const message = selectionError()
    setError(message)
    if (message) return
    addItem(line())
  }

  function buyNow() {
    const message = selectionError()
    setError(message)
    if (message) return
    sessionStorage.setItem(BUY_NOW_KEY, JSON.stringify({ items: [line()] }))
    navigate('/checkout?mode=buy')
  }

  const related = relatedProducts(product)

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 md:px-6">
      <p className="text-sm text-ink/50">
        <Link to="/shop" className="hover:text-plum">Shop</Link> /{' '}
        <Link to={`/shop?category=${product.category}`} className="hover:text-plum">{categoryLabel[product.category]}</Link>
      </p>
      <div className="mt-6 grid gap-10 lg:grid-cols-2">
        <div>
          <div className="overflow-hidden rounded-[2rem] bg-blush">
            <img src={activeImage} alt={product.name} className="aspect-[4/5] w-full object-cover" />
          </div>
          <div className="mt-3 flex gap-3">
            {product.images.map((src, index) => (
              <button key={src} type="button" onClick={() => setImage(index)} className={`overflow-hidden rounded-2xl ${index === image ? 'ring-2 ring-plum' : ''}`}>
                <img src={src} alt="" className="h-20 w-16 object-cover" />
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-plum/60">{categoryLabel[product.category]}</p>
          <h1 className="mt-2 font-display text-5xl">{product.name}</h1>
          <div className="mt-4 flex items-center gap-4">
            <Stars value={product.rating} />
            <span className="text-sm text-ink/50">{product.reviewCount} reviews</span>
          </div>
          <p className="mt-5 font-display text-4xl">
            {product.compareAt ? <span className="mr-3 text-2xl text-ink/35 line-through">{formatPKR(product.compareAt)}</span> : null}
            {formatPKR(product.price)}
          </p>
          <p className="mt-3 text-sm text-plum">{product.stock > 5 ? 'In stock' : `Only ${product.stock} left`}</p>
          <p className="mt-6 max-w-xl leading-8 text-ink/80">{product.description}</p>
          <ul className="mt-4 space-y-1 text-sm text-ink/70">
            {product.details.map((detail) => <li key={detail}>· {detail}</li>)}
          </ul>

          {product.colors.length ? (
            <div className="mt-8">
              <p className="text-xs uppercase tracking-[0.18em] text-plum/60">Colour {color ? `· ${color}` : ''}</p>
              <div className="mt-3 flex gap-3">
                {product.colors.map((swatch) => (
                  <button
                    key={swatch.name}
                    type="button"
                    aria-label={swatch.name}
                    onClick={() => setColor(swatch.name)}
                    className={`h-9 w-9 rounded-full border ${color === swatch.name ? 'ring-2 ring-plum ring-offset-2' : 'border-plum/20'}`}
                    style={{ background: swatch.hex }}
                  />
                ))}
              </div>
            </div>
          ) : null}

          {product.sizes.length ? (
            <div className="mt-6">
              <p className="text-xs uppercase tracking-[0.18em] text-plum/60">Size</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {product.sizes.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setSize(option)}
                    className={`min-w-12 rounded-full px-3 py-2 text-sm ${size === option ? 'bg-plum text-cream' : 'bg-white'}`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <QtySelector value={quantity} max={product.stock} onChange={setQuantity} />
            <button type="button" onClick={addToCart} className={btn.solid}>Add to Cart</button>
            <button type="button" onClick={buyNow} className={btn.peach}>Buy Now</button>
            <button type="button" onClick={() => toggle(product.id, product.name)} className={btn.line} aria-label="Wishlist">
              <Heart size={16} className={saved ? 'fill-plum' : ''} /> Wishlist
            </button>
          </div>
          {error ? <p className="mt-3 text-sm text-plum">{error}</p> : null}
        </div>
      </div>

      <section className="mt-20">
        <h2 className="font-display text-4xl">Related pieces</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((item) => <ProductCard key={item.id} product={item} />)}
        </div>
      </section>
    </div>
  )
}
