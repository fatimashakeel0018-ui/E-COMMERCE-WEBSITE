import { Search, X } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { products } from '@shared/products.js'
import { formatPKR } from '@shared/pricing.js'

export default function SearchOverlay({ open, onClose }) {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    if (!open) return undefined
    const onKey = (event) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  const results = useMemo(() => {
    const term = query.trim().toLowerCase()
    if (!term) return products.slice(0, 5)
    return products.filter((product) =>
      `${product.name} ${product.category} ${product.description}`.toLowerCase().includes(term),
    )
  }, [query])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 bg-ink/40 backdrop-blur-sm" onClick={onClose}>
      <div
        className="mx-auto mt-20 w-[min(720px,calc(100%-2rem))] rounded-[1.8rem] bg-cream p-6 shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <form
          onSubmit={(event) => {
            event.preventDefault()
            const trimmed = query.trim()
            onClose()
            navigate(trimmed ? `/shop?q=${encodeURIComponent(trimmed)}` : '/shop')
          }}
          className="flex items-center gap-3 border-b border-plum/10 pb-4"
        >
          <Search size={18} className="text-plum" />
          <input
            autoFocus
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search shoes, makeup, clothes, jewellery"
            className="w-full bg-transparent text-lg outline-none"
            aria-label="Search products"
          />
          <button type="button" onClick={onClose} aria-label="Close search" className="text-plum">
            <X size={18} />
          </button>
        </form>
        <ul className="mt-4 max-h-[60vh] space-y-2 overflow-auto">
          {results.length === 0 ? (
            <li className="py-8 text-center text-ink/60">No pieces match that search.</li>
          ) : results.map((product) => (
            <li key={product.id}>
              <Link
                to={`/product/${product.id}`}
                onClick={onClose}
                className="flex items-center gap-4 rounded-2xl p-2 transition hover:bg-white"
              >
                <img src={product.images[0]} alt="" className="h-16 w-14 rounded-xl object-cover" />
                <span className="flex-1">
                  <span className="block font-display text-lg">{product.name}</span>
                  <span className="text-sm text-ink/60">{formatPKR(product.price)}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <Link
          to={query.trim() ? `/shop?q=${encodeURIComponent(query.trim())}` : '/shop'}
          onClick={onClose}
          className="mt-4 inline-block text-sm uppercase tracking-[0.16em] text-plum"
        >
          View all in shop
        </Link>
      </div>
    </div>
  )
}
