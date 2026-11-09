import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, Spark } from './icons'
import { ease } from './motion'

const links = ['Home', 'Platform', 'Solutions', 'Insights', 'Pricing', 'Contact']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      className={`nav ${scrolled ? 'is-scrolled' : ''}`}
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, ease, delay: 0.1 }}
    >
      <div className="container nav-inner">
        <motion.a href="#home" className="nav-logo" aria-label="Template01 home" initial="rest" whileHover="hover" animate="rest">
          <motion.span
            className="nav-logo-icon"
            variants={{ rest: { rotate: 0 }, hover: { rotate: 90 } }}
            transition={{ duration: 0.6, ease }}
          >
            <Spark size={34} />
          </motion.span>
          <span className="nav-logo-text">Template01</span>
        </motion.a>

        <nav className={`nav-links ${open ? 'open' : ''}`}>
          {links.map((l, i) => (
            <span key={l} style={{ display: 'contents' }}>
              <motion.a
                href={`#${l.toLowerCase()}`}
                className={i === 0 ? 'active' : ''}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease, delay: 0.25 + i * 0.06 }}
                onClick={() => setOpen(false)}
              >
                {l}
              </motion.a>
              {i < links.length - 1 && <span className="nav-sep">/</span>}
            </span>
          ))}
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <a href="#contact" className="btn btn--light btn--sm nav-cta" style={{ height: 44, paddingLeft: 18 }}>
            Request Demo
            <span className="btn-icon" style={{ width: 32, height: 32 }}>
              <ArrowUpRight size={14} />
            </span>
          </a>
          <button className="nav-burger" aria-label="Toggle menu" onClick={() => setOpen((o) => !o)}>
            <Menu />
          </button>
        </div>
      </div>
    </motion.header>
  )
}
