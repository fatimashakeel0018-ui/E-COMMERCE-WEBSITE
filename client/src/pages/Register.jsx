import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { btn, Field } from '../components/ui'

export default function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' })
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  function update(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
  }

  async function submit(event) {
    event.preventDefault()
    if (form.name.trim().length < 2) return setError('Enter your full name.')
    if (form.password.length < 6) return setError('Password must be at least 6 characters.')
    if (form.password !== form.confirm) return setError('Passwords do not match.')
    setBusy(true)
    setError('')
    try {
      await register({ name: form.name, email: form.email, password: form.password })
      navigate('/account')
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="mx-auto max-w-xl px-4 py-16">
      <form onSubmit={submit} className="space-y-4 rounded-[1.8rem] bg-white p-6 md:p-8">
        <h1 className="font-display text-4xl">Create an account</h1>
        <Field label="Full name">
          <input name="name" value={form.name} onChange={update} className="field" autoComplete="name" required />
        </Field>
        <Field label="Email address">
          <input name="email" type="email" value={form.email} onChange={update} className="field" autoComplete="email" required />
        </Field>
        <Field label="Password">
          <input name="password" type="password" value={form.password} onChange={update} className="field" autoComplete="new-password" required />
        </Field>
        <Field label="Confirm password">
          <input name="confirm" type="password" value={form.confirm} onChange={update} className="field" autoComplete="new-password" required />
        </Field>
        {error ? <p className="text-sm text-plum">{error}</p> : null}
        <button type="submit" disabled={busy} className={btn.solid}>{busy ? 'Creating…' : 'Sign up'}</button>
        <p className="text-sm text-ink/70">
          Already have an account? <Link to="/login" className="text-plum underline">Login</Link>
        </p>
      </form>
    </div>
  )
}
