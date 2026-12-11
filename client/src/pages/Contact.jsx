import { ChevronDown, Mail, MapPin, Phone } from 'lucide-react'
import { useState } from 'react'
import { api } from '../lib/api'
import { FacebookIcon, InstagramIcon } from '../components/SocialIcons'
import { btn, Field } from '../components/ui'

const faqs = [
  { q: 'How long does delivery take?', a: 'Orders placed inside Pakistan usually arrive within 5 to 7 days. The confirmation page shows the estimated window for your city.' },
  { q: 'Can I change an order after placing it?', a: 'Write to hello@velora.pk with your order ID as soon as you can. We can update an order before it leaves the studio.' },
  { q: 'Do you offer cash on delivery?', a: 'Yes. Cash on Delivery is available at checkout, alongside demo card, Easypaisa and JazzCash options.' },
  { q: 'What is your return window?', a: 'Unworn pieces with tags can be returned within 7 days of delivery. Makeup that has been opened cannot be returned.' },
]

const empty = { name: '', email: '', subject: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)
  const [open, setOpen] = useState(0)
  const [busy, setBusy] = useState(false)

  function update(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
  }

  async function submit(event) {
    event.preventDefault()
    const next = {}
    if (form.name.trim().length < 2) next.name = 'Enter your full name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = 'Enter a valid email address.'
    if (form.subject.trim().length < 3) next.subject = 'Enter a subject.'
    if (form.message.trim().length < 10) next.message = 'Write at least 10 characters.'
    setErrors(next)
    if (Object.keys(next).length) return
    setBusy(true)
    try {
      await api('/api/contact', { method: 'POST', body: form })
      setSent(true)
      setForm(empty)
    } catch (err) {
      setErrors({ form: err.message })
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 md:px-6">
      <p className="text-xs uppercase tracking-[0.28em] text-plum/60">Contact</p>
      <h1 className="mt-3 max-w-3xl font-display text-5xl leading-tight md:text-6xl">We'd Love to Hear From You.</h1>
      <div className="mt-10 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <form onSubmit={submit} className="space-y-4 rounded-[1.8rem] bg-white p-6" noValidate>
          {sent ? (
            <p className="rounded-2xl bg-blush px-4 py-3 text-sm text-plum">
              Message sent. Our studio will reply at the email you shared.
            </p>
          ) : null}
          <Field label="Full name" error={errors.name}>
            <input name="name" value={form.name} onChange={update} className="field" autoComplete="name" />
          </Field>
          <Field label="Email" error={errors.email}>
            <input name="email" type="email" value={form.email} onChange={update} className="field" autoComplete="email" />
          </Field>
          <Field label="Subject" error={errors.subject}>
            <input name="subject" value={form.subject} onChange={update} className="field" />
          </Field>
          <Field label="Message" error={errors.message}>
            <textarea name="message" value={form.message} onChange={update} className="field min-h-36" />
          </Field>
          {errors.form ? <p className="text-sm text-plum">{errors.form}</p> : null}
          <button type="submit" disabled={busy} className={btn.solid}>{busy ? 'Sending…' : 'Send Message'}</button>
        </form>
        <aside className="rounded-[1.8rem] bg-plum p-8 text-cream">
          <h2 className="font-display text-4xl">Customer support</h2>
          <ul className="mt-6 space-y-4 text-sm text-cream/85">
            <li className="flex gap-3"><Mail size={18} /> hello@velora.pk</li>
            <li className="flex gap-3"><Phone size={18} /> +92 21 000 0000</li>
            <li className="flex gap-3"><MapPin size={18} /> 12 Zamzama Lane, Clifton, Karachi</li>
          </ul>
          <p className="mt-6 text-sm text-cream/70">Daily, 10:00–19:00 PKT</p>
          <div className="mt-6 flex gap-3">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram" className="grid h-11 w-11 place-items-center rounded-full bg-cream/10 transition hover:bg-cream/20"><InstagramIcon size={18} /></a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook" className="grid h-11 w-11 place-items-center rounded-full bg-cream/10 transition hover:bg-cream/20"><FacebookIcon size={18} /></a>
          </div>
        </aside>
      </div>
      <section className="mt-16">
        <h2 className="font-display text-4xl">FAQ</h2>
        <div className="mt-6 divide-y divide-plum/10 rounded-[1.6rem] bg-white">
          {faqs.map((item, index) => (
            <div key={item.q}>
              <button type="button" className="flex w-full items-center justify-between px-6 py-5 text-left" onClick={() => setOpen(open === index ? -1 : index)}>
                <span className="font-medium">{item.q}</span>
                <ChevronDown size={18} className={`transition ${open === index ? 'rotate-180' : ''}`} />
              </button>
              {open === index ? <p className="px-6 pb-5 text-sm leading-7 text-ink/70">{item.a}</p> : null}
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
