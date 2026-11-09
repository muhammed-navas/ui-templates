import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { SearchIcon, CartIcon, MenuIcon } from './icons.jsx'
import { ease } from './motion.jsx'

const links = ['New Arrivals', 'Collection', 'Decor', 'About']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      className={`nav ${scrolled ? 'scrolled' : ''}`}
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, ease }}
    >
      <div className="container nav-inner">
        <div className="nav-left">
          <nav className="nav-links">
            {links.map((l) => (
              <a key={l} href="#">{l}</a>
            ))}
          </nav>
          <button className="icon-btn menu-btn" aria-label="Open menu"><MenuIcon /></button>
        </div>
        <a href="#" className="logo">LUMORA</a>
        <div className="nav-actions">
          <button className="icon-btn" aria-label="Search"><SearchIcon /></button>
          <button className="icon-btn" aria-label="Cart">
            <CartIcon />
            <span className="cart-dot">2</span>
          </button>
        </div>
      </div>
    </motion.header>
  )
}
