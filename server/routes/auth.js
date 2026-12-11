import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { createUser, findUserByEmail } from '../db.js'
import { safeRouter } from '../router.js'

const router = safeRouter()

function secret() {
  return process.env.JWT_SECRET || 'velora-dev-secret'
}

function tokenFor(user) {
  return jwt.sign({ id: user.id, email: user.email, name: user.name }, secret(), { expiresIn: '7d' })
}

function publicUser(user) {
  return { id: user.id, name: user.name, email: user.email }
}

router.post('/register', async (req, res) => {
  const name = String(req.body.name || '').trim()
  const email = String(req.body.email || '').trim().toLowerCase()
  const password = String(req.body.password || '')
  if (name.length < 2) return res.status(400).json({ message: 'Enter your full name.' })
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ message: 'Enter a valid email address.' })
  if (password.length < 6) return res.status(400).json({ message: 'Password must be at least 6 characters.' })
  const existing = await findUserByEmail(email)
  if (existing) return res.status(409).json({ message: 'An account with this email already exists.' })
  const passwordHash = await bcrypt.hash(password, 10)
  const user = await createUser({ name, email, passwordHash })
  res.status(201).json({ token: tokenFor(user), user: publicUser(user) })
})

router.post('/login', async (req, res) => {
  const email = String(req.body.email || '').trim().toLowerCase()
  const password = String(req.body.password || '')
  const user = await findUserByEmail(email)
  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    return res.status(401).json({ message: 'Email or password is incorrect.' })
  }
  res.json({ token: tokenFor(user), user: publicUser(user) })
})

export default router
