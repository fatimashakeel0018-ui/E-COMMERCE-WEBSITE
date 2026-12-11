import { createContext, useContext, useEffect, useState } from 'react'

const KEY = 'velora-wishlist'
const WishlistContext = createContext(null)

function load() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || []
  } catch {
    return []
  }
}

export function WishlistProvider({ children }) {
  const [ids, setIds] = useState(load)
  const [toast, setToast] = useState('')

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(ids))
  }, [ids])

  useEffect(() => {
    if (!toast) return undefined
    const timer = setTimeout(() => setToast(''), 2200)
    return () => clearTimeout(timer)
  }, [toast])

  function toggle(productId, name) {
    setIds((current) => {
      if (current.includes(productId)) {
        setToast(`${name} removed from wishlist.`)
        return current.filter((id) => id !== productId)
      }
      setToast(`${name} saved to wishlist.`)
      return [...current, productId]
    })
  }

  function has(productId) {
    return ids.includes(productId)
  }

  return (
    <WishlistContext.Provider value={{ ids, count: ids.length, toggle, has, toast }}>
      {children}
    </WishlistContext.Provider>
  )
}

export function useWishlist() {
  return useContext(WishlistContext)
}
