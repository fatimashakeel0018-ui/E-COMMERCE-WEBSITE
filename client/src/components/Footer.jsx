import { Mail, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import Newsletter from './Newsletter'
import { FacebookIcon, InstagramIcon } from './SocialIcons'

const currentYear = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="mt-20 bg-plum-deep text-cream">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <p className="font-display text-4xl tracking-[0.16em]">VELORA</p>
          <p className="mt-4 max-w-sm text-sm leading-7 text-cream/75">
            Discover your style. Define your world. A premium edit of fashion, beauty, shoes and jewellery, chosen for everyday elegance.
          </p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-peach">Quick links</p>
          <ul className="mt-4 space-y-2 text-sm text-cream/80">
            <li><Link to="/" className="hover:text-cream">Home</Link></li>
            <li><Link to="/shop" className="hover:text-cream">Shop Now</Link></li>
            <li><Link to="/about" className="hover:text-cream">About Us</Link></li>
            <li><Link to="/contact" className="hover:text-cream">Contact Us</Link></li>
            <li><Link to="/account?tab=orders" className="hover:text-cream">My Orders</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-peach">Shop</p>
          <ul className="mt-4 space-y-2 text-sm text-cream/80">
            <li><Link to="/shop?category=shoes" className="hover:text-cream">Shoes</Link></li>
            <li><Link to="/shop?category=makeup" className="hover:text-cream">Makeup</Link></li>
            <li><Link to="/shop?category=clothing" className="hover:text-cream">Clothes</Link></li>
            <li><Link to="/shop?category=jewellery" className="hover:text-cream">Jewellery</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-peach">Contact</p>
          <ul className="mt-4 space-y-3 text-sm text-cream/80">
            <li className="flex gap-2"><MapPin size={16} className="mt-0.5 shrink-0" /> 12 Zamzama Lane, Clifton, Karachi</li>
            <li className="flex gap-2"><Mail size={16} className="mt-0.5 shrink-0" /> <a href="mailto:hello@velora.pk">hello@velora.pk</a></li>
          </ul>
          <div className="mt-5 flex gap-3">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram" className="grid h-10 w-10 place-items-center rounded-full border border-cream/20 hover:bg-cream hover:text-plum"><InstagramIcon size={16} /></a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook" className="grid h-10 w-10 place-items-center rounded-full border border-cream/20 hover:bg-cream hover:text-plum"><FacebookIcon size={16} /></a>
          </div>
          <div className="mt-6">
            <p className="mb-3 text-xs uppercase tracking-[0.22em] text-peach">Newsletter</p>
            <Newsletter compact />
          </div>
        </div>
      </div>
      <div className="border-t border-cream/10 px-6 py-5 text-center text-xs tracking-wide text-cream/60">
        © {currentYear} VELORA. All rights reserved.
      </div>
    </footer>
  )
}
