import { useState } from 'react'

export default function Newsletter({ compact = false }) {
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  function submit(event) {
    event.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Enter a valid email address.')
      setMessage('')
      return
    }
    setError('')
    setMessage('You are on the list. Watch for the next edit.')
    setEmail('')
  }

  if (compact) {
    return (
      <form onSubmit={submit} className="space-y-2">
        <div className="flex gap-2">
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Email address"
            aria-label="Email address"
            className="w-full rounded-full border border-cream/20 bg-white/10 px-4 py-2.5 text-sm text-cream placeholder:text-cream/50 outline-none"
          />
          <button type="submit" className="rounded-full bg-peach px-4 py-2.5 text-sm text-ink">Join</button>
        </div>
        {error ? <p className="text-sm text-peach">{error}</p> : null}
        {message ? <p className="text-sm text-lavender">{message}</p> : null}
      </form>
    )
  }

  return (
    <section className="overflow-hidden rounded-[2rem] bg-plum px-6 py-14 text-cream md:px-14">
      <div className="grid items-end gap-8 md:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-peach">The edit</p>
          <h2 className="mt-3 font-display text-4xl leading-tight md:text-5xl">Notes on style, offers, and new arrivals.</h2>
        </div>
        <form onSubmit={submit} className="space-y-3">
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Your email address"
            aria-label="Your email address"
            className="w-full rounded-full border border-cream/20 bg-white/10 px-5 py-3.5 text-cream placeholder:text-cream/50 outline-none"
          />
          <button type="submit" className="rounded-full bg-peach px-6 py-3 text-sm tracking-wide text-ink">
            Subscribe
          </button>
          {error ? <p className="text-sm text-peach">{error}</p> : null}
          {message ? <p className="text-sm text-lavender">{message}</p> : null}
        </form>
      </div>
    </section>
  )
}
