import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { btn, Field } from '../components/ui'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function submit(event) {
    event.preventDefault()
    setBusy(true)
    setError('')
    try {
      await login(form)
      navigate(params.get('next') || '/account')
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="mx-auto grid min-h-[70vh] max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:px-6">
      <div className="hidden overflow-hidden rounded-[2rem] bg-plum p-10 text-cream md:block">
        <p className="font-display text-5xl leading-tight">Welcome back to the edit.</p>
        <p className="mt-4 text-cream/75">Your bag and wishlist stay with you even before you sign in.</p>
      </div>
      <form onSubmit={submit} className="space-y-4 rounded-[1.8rem] bg-white p-6 md:p-8">
        <h1 className="font-display text-4xl">Login</h1>
        <Field label="Email address">
          <input type="email" required value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} className="field" autoComplete="email" />
        </Field>
        <Field label="Password">
          <input type="password" required value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} className="field" autoComplete="current-password" />
        </Field>
        {error ? <p className="text-sm text-plum">{error}</p> : null}
        <button type="submit" disabled={busy} className={btn.solid}>{busy ? 'Signing in…' : 'Login'}</button>
        <p className="text-sm text-ink/70">
          New here? <Link to="/register" className="text-plum underline">Create an account</Link>
        </p>
      </form>
    </div>
  )
}
