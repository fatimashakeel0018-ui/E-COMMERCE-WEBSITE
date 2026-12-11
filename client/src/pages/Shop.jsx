import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { categories, products } from '@shared/products.js'
import ProductCard from '../components/ProductCard'
import { btn } from '../components/ui'

const sorts = [
  { id: 'featured', label: 'Featured' },
  { id: 'price-asc', label: 'Price: low to high' },
  { id: 'price-desc', label: 'Price: high to low' },
  { id: 'newest', label: 'Newest' },
]

export default function Shop() {
  const [params, setParams] = useSearchParams()
  const category = params.get('category') || 'all'
  const query = params.get('q') || ''
  const sort = params.get('sort') || 'featured'

  function setParam(key, value) {
    const next = new URLSearchParams(params)
    if (!value || value === 'all' || value === 'featured') next.delete(key)
    else next.set(key, value)
    setParams(next)
  }

  const visible = useMemo(() => {
    const term = query.trim().toLowerCase()
    let list = products.filter((product) => category === 'all' || product.category === category)
    if (term) {
      list = list.filter((product) => `${product.name} ${product.category} ${product.description}`.toLowerCase().includes(term))
    }
    const copy = [...list]
    if (sort === 'price-asc') copy.sort((a, b) => a.price - b.price)
    if (sort === 'price-desc') copy.sort((a, b) => b.price - a.price)
    if (sort === 'newest') copy.sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    return copy
  }, [category, query, sort])

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 md:px-6">
      <p className="text-xs uppercase tracking-[0.28em] text-plum/60">The edit</p>
      <h1 className="mt-2 font-display text-5xl md:text-6xl">Shop Now</h1>
      <p className="mt-3 max-w-xl text-ink/70">Twelve pieces across shoes, makeup, clothes and jewellery. Filter, search, and sort the whole collection.</p>

      <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {categories.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setParam('category', item.id)}
              className={`rounded-full px-4 py-2 text-sm transition ${category === item.id ? 'bg-plum text-cream' : 'bg-white text-ink hover:bg-blush'}`}
            >
              {item.label}
            </button>
          ))}
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            value={query}
            onChange={(event) => setParam('q', event.target.value)}
            placeholder="Search products"
            aria-label="Search products"
            className="field sm:w-64"
          />
          <select
            value={sort}
            onChange={(event) => setParam('sort', event.target.value)}
            aria-label="Sort products"
            className="field sm:w-56"
          >
            {sorts.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
          </select>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between gap-4">
        <p className="text-sm text-ink/60">{visible.length} {visible.length === 1 ? 'piece' : 'pieces'}</p>
        {(category !== 'all' || query.trim() || sort !== 'featured') ? (
          <button type="button" onClick={() => setParams({})} className="text-sm text-plum underline underline-offset-4">
            Clear filters
          </button>
        ) : null}
      </div>
      {visible.length === 0 ? (
        <div className="mt-10 rounded-[1.6rem] bg-white p-8 text-center">
          <p className="font-display text-3xl">Nothing matches that filter.</p>
          <button type="button" onClick={() => setParams({})} className={`${btn.solid} mt-6`}>
            Show all pieces
          </button>
        </div>
      ) : (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      )}
    </div>
  )
}
