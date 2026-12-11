import { randomBytes } from 'crypto'
import jwt from 'jsonwebtoken'
import { createOrder, getOrder, getOrdersByUser } from '../db.js'
import { getProduct } from '../../shared/products.js'
import { summarize } from '../../shared/pricing.js'
import { safeRouter } from '../router.js'

const router = safeRouter()
const methods = new Set(['cod', 'card', 'easypaisa', 'jazzcash'])

function secret() {
  return process.env.JWT_SECRET || 'velora-dev-secret'
}

function optionalUser(req) {
  const header = req.headers.authorization || ''
  if (!header.startsWith('Bearer ')) return null
  try {
    return jwt.verify(header.slice(7), secret())
  } catch {
    return null
  }
}

function requireUser(req, res, next) {
  const user = optionalUser(req)
  if (!user) return res.status(401).json({ message: 'Please log in.' })
  req.user = user
  next()
}

const phonePattern = /^(?:\+92|0)3\d{9}$/

function validateCustomer(input) {
  const customer = {
    fullName: String(input.fullName || '').trim(),
    email: String(input.email || '').trim().toLowerCase(),
    phone: String(input.phone || '').replace(/[\s-]/g, ''),
    address: String(input.address || '').trim(),
    city: String(input.city || '').trim(),
    postalCode: String(input.postalCode || '').trim(),
    instructions: String(input.instructions || '').trim(),
  }
  if (customer.fullName.length < 2) return 'Enter your full name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email)) return 'Enter a valid email address.'
  if (!phonePattern.test(customer.phone)) return 'Enter a valid Pakistani mobile number.'
  if (customer.address.length < 8) return 'Enter a complete address.'
  if (customer.city.length < 2) return 'Enter your city.'
  if (!/^\d{5}$/.test(customer.postalCode)) return 'Enter a 5-digit postal code.'
  return customer
}

function estimatedDelivery() {
  const start = new Date()
  const end = new Date()
  start.setDate(start.getDate() + 5)
  end.setDate(end.getDate() + 7)
  const format = (date) => date.toLocaleDateString('en-PK', { day: 'numeric', month: 'long', year: 'numeric' })
  return `${format(start)} – ${format(end)}`
}

router.get('/', requireUser, async (req, res) => {
  const orders = await getOrdersByUser(req.user.id)
  res.json(orders)
})

router.get('/:id', async (req, res) => {
  const order = await getOrder(req.params.id)
  if (!order) return res.status(404).json({ message: 'Order not found.' })
  res.json(order)
})

router.post('/', async (req, res) => {
  const customer = validateCustomer(req.body.customer || {})
  if (typeof customer === 'string') return res.status(400).json({ message: customer })
  const method = String(req.body.paymentMethod || '')
  if (!methods.has(method)) return res.status(400).json({ message: 'Choose a payment method.' })
  const requested = Array.isArray(req.body.items) ? req.body.items : []
  if (!requested.length) return res.status(400).json({ message: 'Your order is empty.' })

  const items = []
  for (const entry of requested) {
    const product = getProduct(entry.productId)
    if (!product) return res.status(400).json({ message: 'A product in this order is no longer available.' })
    const quantity = Math.max(1, Math.min(product.stock, Number(entry.quantity) || 1))
    const size = entry.size ? String(entry.size) : null
    const color = entry.color ? String(entry.color) : null
    if (product.sizes.length && !product.sizes.includes(size)) {
      return res.status(400).json({ message: `Choose a size for ${product.name}.` })
    }
    if (product.colors.length && !product.colors.some((swatch) => swatch.name === color)) {
      return res.status(400).json({ message: `Choose a colour for ${product.name}.` })
    }
    items.push({
      productId: product.id,
      name: product.name,
      price: product.price,
      quantity,
      size,
      color,
      image: product.images[0],
    })
  }

  const user = optionalUser(req)
  const totals = summarize(items)
  const order = await createOrder({
    id: `VLR-${randomBytes(4).toString('hex').toUpperCase()}`,
    userId: user?.id ?? null,
    customer,
    items,
    ...totals,
    paymentMethod: method,
    estimatedDelivery: estimatedDelivery(),
  })
  res.status(201).json(order)
})

export default router
