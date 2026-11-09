import { useEffect, useState } from 'react'
import Blob from './Blob.jsx'
import { Icon } from './icons.jsx'

const links = [
  { href: '#why', label: 'Why Bloop' },
  { href: '#shop', label: 'Shop' },
  { href: '#how', label: 'How to buy' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar({ cartCount, bump }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="container nav__inner">
        <a href="#top" className="logo" aria-label="Bloop home">
          <Blob color="purple" face="sleepy" size={34} />
          <span>bloop</span>
        </a>

        <nav className={`nav__links ${open ? 'is-open' : ''}`}>
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
        </nav>

        <div className="nav__actions">
          <a href="#shop" className={`cart ${bump ? 'cart--bump' : ''}`} aria-label={`Bag, ${cartCount} items`}>
            <Icon.bag width="20" height="20" />
            {cartCount > 0 && <span className="cart__count">{cartCount}</span>}
          </a>
          <a href="#shop" className="btn btn--dark btn--sm nav__cta">Shop now</a>
          <button className="nav__toggle" onClick={() => setOpen((o) => !o)} aria-label="Toggle menu" aria-expanded={open}>
            {open ? <Icon.close width="22" height="22" /> : <Icon.menu width="22" height="22" />}
          </button>
        </div>
      </div>
    </header>
  )
}
