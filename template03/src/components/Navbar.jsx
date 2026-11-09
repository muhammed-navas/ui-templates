import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Logo, Menu, Search, User, Bag, ChevronDown, UsFlag } from './Icons.jsx'
import { navLinks } from '../data.js'
import { ease } from './motion.jsx'

export default function Navbar({ alwaysSolid = false, page = 'home' }) {
  const [solid, setSolid] = useState(alwaysSolid)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (alwaysSolid) return
    const onScroll = () => setSolid(window.scrollY > window.innerHeight * 0.75)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [alwaysSolid])

  return (
    <motion.header
      className={`nav ${solid ? 'nav--solid' : ''}`}
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1.1, ease, delay: 0.5 }}
    >
      <div className="nav__bar">
        <nav className="nav__left">
          <button className="icon-btn" aria-label="Open menu" onClick={() => setOpen((v) => !v)}><Menu /></button>
          {navLinks.map((l) => (
            <a key={l.label} href={l.href} className={`nav__link ${l.page === page ? 'is-active' : ''}`} aria-current={l.page === page ? 'page' : undefined}>{l.label}</a>
          ))}
        </nav>
        <a href="/" className="nav__logo" aria-label="Oxmio home"><Logo /></a>
        <div className="nav__right">
          <button className="nav__currency"><UsFlag /> USD <ChevronDown /></button>
          <button className="icon-btn" aria-label="Search"><Search /></button>
          <button className="icon-btn" aria-label="Account"><User /></button>
          <button className="icon-btn nav__bag" aria-label="Cart"><Bag /><span className="nav__dot" /></button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            className="nav__drawer"
            initial={{ opacity: 0, y: -10, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -10, filter: 'blur(6px)' }}
            transition={{ duration: 0.45, ease }}
          >
            {navLinks.map((l, i) => (
              <motion.a key={l.label} href={l.href} onClick={() => setOpen(false)} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * i, ease }}>
                {l.label}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
