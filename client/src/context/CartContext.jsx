import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { getProduct } from '@shared/products.js'
import { lineIdFor, summarize } from '@shared/pricing.js'

const KEY = 'velora-cart'
const CartContext = createContext(null)

function load() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || []
  } catch {
    return []
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(load)
  const [toast, setToast] = useState('')

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(items))
  }, [items])

  useEffect(() => {
    if (!toast) return undefined
    const timer = setTimeout(() => setToast(''), 2400)
    return () => clearTimeout(timer)
  }, [toast])

  const actions = useMemo(() => ({
    addItem(input) {
      const product = getProduct(input.productId)
      if (!product || product.stock < 1) {
        setToast('This piece is currently unavailable.')
        return
      }
      const line = {
        lineId: lineIdFor(input),
        productId: product.id,
        name: product.name,
        price: product.price,
        image: product.images[0],
        category: product.category,
        size: input.size || null,
        color: input.color || null,
        quantity: Math.max(1, Number(input.quantity) || 1),
      }
      setItems((current) => {
        const existing = current.find((item) => item.lineId === line.lineId)
        if (!existing) return [...current, { ...line, quantity: Math.min(product.stock, line.quantity) }]
        return current.map((item) => (
          item.lineId === line.lineId
            ? { ...item, quantity: Math.min(product.stock, item.quantity + line.quantity) }
            : item
        ))
      })
      setToast(`${product.name} added to your bag.`)
    },
    updateQty(lineId, quantity) {
      setItems((current) => current.map((item) => {
        if (item.lineId !== lineId) return item
        const product = getProduct(item.productId)
        return { ...item, quantity: Math.max(1, Math.min(product?.stock || 1, quantity)) }
      }))
    },
    removeItem(lineId) {
      setItems((current) => current.filter((item) => item.lineId !== lineId))
    },
    clear() {
      setItems([])
    },
  }), [])

  const totals = summarize(items)
  const count = items.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <CartContext.Provider value={{ items, count, toast, ...totals, ...actions }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  return useContext(CartContext)
}
