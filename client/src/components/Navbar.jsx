import { Heart, Menu, Search, ShoppingBag, UserRound, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import SearchOverlay from './SearchOverlay'

const links = [
  { to: '/', label: 'Home' },
  { to: '/shop', label: 'Shop Now' },
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Contact Us' },
]

function itemClass({ isActive }) {
  return `text-sm tracking-wide transition ${isActive ? 'text-plum' : 'text-ink/70 hover:text-plum'}`
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [search, setSearch] = useState(false)
  const { count } = useCart()
  const { count: saved } = useWishlist()
  const { user } = useAuth()

  function close() {
    setOpen(false)
  }

  useEffect(() => {
    if (!open) return undefined
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="sticky top-0 z-40 border-b border-plum/10 bg-cream/85 backdrop-blur-md">
      <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between px-4 md:px-6">
        <button type="button" className="md:hidden" aria-label="Open menu" onClick={() => setOpen(true)}>
          <Menu size={22} />
        </button>
        <Link to="/" className="font-display text-3xl tracking-[0.14em] text-plum" onClick={close}>
          VELORA
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} className={itemClass} end={link.to === '/'}>
              {link.label}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-1 sm:gap-2">
          <button type="button" aria-label="Search" className="grid h-10 w-10 place-items-center rounded-full hover:bg-blush" onClick={() => setSearch(true)}>
            <Search size={18} />
          </button>
          <Link to="/account?tab=wishlist" aria-label="Wishlist" className="relative grid h-10 w-10 place-items-center rounded-full hover:bg-blush">
            <Heart size={18} />
            {saved > 0 ? <span className="absolute right-1 top-1 grid h-4 min-w-4 place-items-center rounded-full bg-plum px-1 text-[10px] text-cream">{saved}</span> : null}
          </Link>
          <Link to="/cart" aria-label="Shopping cart" className="relative grid h-10 w-10 place-items-center rounded-full hover:bg-blush">
            <ShoppingBag size={18} />
            <span className="absolute right-1 top-1 grid h-4 min-w-4 place-items-center rounded-full bg-peach px-1 text-[10px] text-ink">{count}</span>
          </Link>
          <Link to={user ? '/account' : '/login'} className="ml-1 hidden items-center gap-2 rounded-full border border-plum/15 px-3 py-2 text-sm sm:inline-flex">
            <UserRound size={16} />
            {user ? user.name.split(' ')[0] : 'Login / Sign Up'}
          </Link>
        </div>
      </div>
      {open ? (
        <div className="fixed inset-0 z-50 bg-ink/40 md:hidden" onClick={close}>
          <nav className="h-full w-[min(320px,86vw)] bg-cream p-6" onClick={(event) => event.stopPropagation()}>
            <div className="mb-8 flex items-center justify-between">
              <span className="font-display text-2xl tracking-[0.14em] text-plum">VELORA</span>
              <button type="button" aria-label="Close menu" onClick={close}><X size={20} /></button>
            </div>
            <div className="flex flex-col gap-5">
              {links.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) => `font-display text-3xl transition ${isActive ? 'text-plum' : 'text-ink/80 hover:text-plum'}`}
                  onClick={close}
                >
                  {link.label}
                </NavLink>
              ))}
              <Link to={user ? '/account' : '/login'} onClick={close} className="mt-4 text-sm uppercase tracking-[0.16em] text-plum">
                {user ? 'My account' : 'Login / Sign Up'}
              </Link>
            </div>
          </nav>
        </div>
      ) : null}
      <SearchOverlay open={search} onClose={() => setSearch(false)} />
    </header>
  )
}
