import { getProduct, products } from '../../shared/products.js'
import { safeRouter } from '../router.js'

const router = safeRouter()

router.get('/', (_req, res) => {
  res.json(products)
})

router.get('/:id', (req, res) => {
  const product = getProduct(req.params.id)
  if (!product) return res.status(404).json({ message: 'Product not found.' })
  res.json(product)
})

export default router
