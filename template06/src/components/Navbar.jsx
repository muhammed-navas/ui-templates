import { useEffect, useState } from 'react'
import { NAV_LEFT, NAV_RIGHT } from '../data.js'
import { Logo } from './icons.jsx'

const ALL = [...NAV_LEFT, ...NAV_RIGHT]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('top')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    )
    ALL.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => {
      window.removeEventListener('scroll', onScroll)
      io.disconnect()
    }
  }, [])

  const link = (l) => (
    <a key={l.id} href={`#${l.id}`} className={active === l.id ? 'is-active' : ''}>
      {l.label}
    </a>
  )

  return (
    <header className={`nav ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="nav__inner">
        <nav className="nav__side" aria-label="Primary">
          {NAV_LEFT.map(link)}
        </nav>

        <a href="#top" className="nav__notch" aria-label="Craiteria home">
          <Logo />
        </a>

        <div className="nav__side nav__side--right">
          <nav aria-label="Secondary">{NAV_RIGHT.map(link)}</nav>
          <a href="#search" className="nav__login">
            Login
          </a>
        </div>
      </div>
    </header>
  )
}
