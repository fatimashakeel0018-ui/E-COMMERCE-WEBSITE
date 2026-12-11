import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { products } from '@shared/products.js'
import Newsletter from '../components/Newsletter'
import ProductCard from '../components/ProductCard'
import { btn } from '../components/ui'

const hero = 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=1800&q=80'
const editorial = 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1400&q=80'

const bands = [
  { id: 'shoes', label: 'Shoes', image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=80' },
  { id: 'makeup', label: 'Makeup', image: 'https://images.unsplash.com/photo-1487412840181-f63f62e6a0ee?auto=format&fit=crop&w=900&q=80' },
  { id: 'clothing', label: 'Clothes', image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=900&q=80' },
  { id: 'jewellery', label: 'Jewellery', image: 'https://images.unsplash.com/photo-1492714485642-dd6df6baafa2?auto=format&fit=crop&w=900&q=80' },
]

const reviews = [
  { name: 'Ayesha K.', city: 'Lahore', text: 'The summer dress arrived pressed and perfect. It looks more expensive than the price.' },
  { name: 'Hira M.', city: 'Karachi', text: 'Velvet Matte Lipstick in Plum Noir is the only shade I reach for now. Colour stays through dinner.' },
  { name: 'Sara Q.', city: 'Islamabad', text: 'The necklace is delicate in the best way. Packaging felt like a gift, even though it was for me.' },
]

function Rail({ title, kicker, items }) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 md:px-6">
      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-plum/60">{kicker}</p>
          <h2 className="mt-2 font-display text-4xl md:text-5xl">{title}</h2>
        </div>
        <Link to="/shop" className="hidden text-sm uppercase tracking-[0.16em] text-plum sm:inline">Shop all</Link>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((product) => <ProductCard key={product.id} product={product} />)}
      </div>
    </section>
  )
}

export default function Home() {
  const trending = products.filter((product) => product.trending)
  const best = products.filter((product) => product.bestSeller)
  const arrivals = [...products].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 4)
  const offers = products.filter((product) => product.offer)

  return (
    <div>
      <section className="relative min-h-[88vh] overflow-hidden">
        <img src={hero} alt="Editorial fashion portrait" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-plum-deep/85 via-plum/55 to-transparent" />
        <div className="relative mx-auto flex min-h-[88vh] max-w-7xl flex-col justify-end px-4 pb-16 pt-28 md:px-6 md:pb-24">
          <p className="text-xs uppercase tracking-[0.35em] text-peach">Discover Your Style. Define Your World.</p>
          <h1 className="mt-4 max-w-3xl font-display text-5xl leading-[0.95] text-cream sm:text-7xl">
            Everything You Love, All in One Place.
          </h1>
          <p className="mt-5 max-w-xl text-lg text-cream/85">Discover fashion, beauty, accessories and more.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/shop" className={btn.peach}>Shop Now <ArrowRight size={16} /></Link>
            <Link to="/shop?category=clothing" className={btn.ghost}>Explore Collection</Link>
          </div>
        </div>
      </section>

      <div className="overflow-hidden border-y border-plum/10 bg-blush py-3 text-xs uppercase tracking-[0.35em] text-plum">
        <div className="marquee-track flex w-max gap-10">
          {Array.from({ length: 2 }, (_, copy) => (
            <p key={copy} className="flex gap-10">
              <span>Shoes</span><span>Makeup</span><span>Clothes</span><span>Jewellery</span>
              <span>New season</span><span>Free delivery over PKR 5,000</span>
            </p>
          ))}
        </div>
      </div>

      <Rail title="Trending now" kicker="This week" items={trending} />
      <Rail title="Best sellers" kicker="Most loved" items={best} />
      <Rail title="New arrivals" kicker="Just in" items={arrivals} />
      <Rail title="Special offers" kicker="For a limited edit" items={offers} />

      <section className="mx-auto max-w-7xl px-4 py-8 md:px-6">
        <div className="mb-8">
          <p className="text-xs uppercase tracking-[0.28em] text-plum/60">Browse</p>
          <h2 className="mt-2 font-display text-4xl md:text-5xl">Shop by category</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-4 md:grid-rows-2">
          {bands.map((band, index) => (
            <Link
              key={band.id}
              to={`/shop?category=${band.id}`}
              className={`group relative overflow-hidden rounded-[1.8rem] ${index === 0 ? 'min-h-80 md:col-span-2 md:row-span-2' : 'min-h-52'}`}
            >
              <img src={band.image} alt={`${band.label} collection`} className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-plum-deep/80 to-transparent" />
              <span className="absolute bottom-5 left-5 font-display text-4xl text-cream">{band.label}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-16 md:grid-cols-2 md:px-6">
        <img src={editorial} alt="A woman walking with shopping bags" className="h-[520px] w-full rounded-[2rem] object-cover" />
        <div className="md:pl-8">
          <p className="text-xs uppercase tracking-[0.28em] text-plum/60">The house</p>
          <h2 className="mt-3 font-display text-5xl leading-tight">Clothes, colour, and jewels edited as one wardrobe.</h2>
          <p className="mt-5 text-lg leading-8 text-ink/75">
            VELORA is a lifestyle store for people who want a few beautiful things rather than a crowded closet. Every piece is chosen to sit beside the others.
          </p>
          <Link to="/about" className={`${btn.line} mt-8`}>Our story</Link>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-8 md:px-6">
        <p className="text-xs uppercase tracking-[0.28em] text-plum/60">Customer reviews</p>
        <h2 className="mt-2 font-display text-4xl md:text-5xl">From the people who wear it</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {reviews.map((review) => (
            <figure key={review.name} className="rounded-[1.6rem] bg-white p-6">
              <blockquote className="font-display text-2xl leading-snug">“{review.text}”</blockquote>
              <figcaption className="mt-6 text-sm text-ink/60">{review.name} · {review.city}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12 md:px-6">
        <Newsletter />
      </div>
    </div>
  )
}
