import { Link } from 'react-router-dom'
import { btn } from '../components/ui'

const portrait = 'https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=1400&q=80'
const studio = 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&w=1400&q=80'

const reasons = [
  { title: 'Quality products', copy: 'We keep the edit small. Each shoe, shade, shirt and jewel is chosen for fabric, finish and how it lives with the rest of the wardrobe.' },
  { title: 'Customer satisfaction', copy: 'Orders are packed with care in Karachi and tracked through to your door. If something is not right, we make it right.' },
  { title: 'One wardrobe', copy: 'Fashion, beauty and jewellery sit together so you can dress a whole day without jumping between stores.' },
]

export default function About() {
  return (
    <div>
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:px-6">
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-plum/60">About us</p>
          <h1 className="mt-3 font-display text-5xl leading-tight md:text-6xl">A house for the pieces you actually wear.</h1>
          <p className="mt-6 text-lg leading-8 text-ink/75">
            VELORA began as a small edit of dresses, lipstick and gold that a group of friends kept borrowing from one another. The store is that same idea, opened to everyone: premium lifestyle shopping with an editorial eye.
          </p>
        </div>
        <img src={portrait} alt="Clothing rack in a softly lit studio" className="h-[480px] w-full rounded-[2rem] object-cover" />
      </section>
      <section className="bg-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 md:grid-cols-2 md:px-6">
          <img src={studio} alt="Interior of a fashion boutique" className="h-80 w-full rounded-[2rem] object-cover md:h-full" />
          <div className="flex flex-col justify-center">
            <h2 className="font-display text-4xl">Mission</h2>
            <p className="mt-4 leading-7 text-ink/75">
              To make beautiful, wearable things easy to find, honestly priced in PKR, and a pleasure to receive.
            </p>
            <h2 className="mt-8 font-display text-4xl">Vision</h2>
            <p className="mt-4 leading-7 text-ink/75">
              A South Asian lifestyle house that feels as considered as an international fashion title, without losing warmth at the door.
            </p>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-16 md:px-6">
        <h2 className="font-display text-4xl md:text-5xl">Why shop with us</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {reasons.map((reason) => (
            <article key={reason.title} className="rounded-[1.6rem] bg-blush p-6">
              <h3 className="font-display text-3xl">{reason.title}</h3>
              <p className="mt-3 leading-7 text-ink/75">{reason.copy}</p>
            </article>
          ))}
        </div>
        <Link to="/shop" className={`${btn.solid} mt-10`}>Shop the edit</Link>
      </section>
    </div>
  )
}
