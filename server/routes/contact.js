import { createMessage } from '../db.js'
import { safeRouter } from '../router.js'

const router = safeRouter()

router.post('/', async (req, res) => {
  const name = String(req.body.name || '').trim()
  const email = String(req.body.email || '').trim().toLowerCase()
  const subject = String(req.body.subject || '').trim()
  const message = String(req.body.message || '').trim()
  if (name.length < 2) return res.status(400).json({ message: 'Enter your full name.' })
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ message: 'Enter a valid email address.' })
  if (subject.length < 3) return res.status(400).json({ message: 'Enter a subject.' })
  if (message.length < 10) return res.status(400).json({ message: 'Write a message of at least 10 characters.' })
  const saved = await createMessage({ name, email, subject, message })
  res.status(201).json({ id: saved.id, message: 'Message sent.' })
})

export default router
