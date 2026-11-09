import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Logo } from './Icons.jsx'
import { ease } from './Motion.jsx'

const links = [
  { label: 'Home', href: '#top' },
  { label: 'About', href: '#about' },
  { label: 'Features', href: '#features' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Contact', href: '#contact' },
]

// One easing for every moving part so they stay perfectly in sync.
const morph = { duration: 0.6, ease: [0.32, 0.72, 0, 1] }

// Compact pill geometry (px)
const GAP = 24 // space between logo / links / login when compact
const PAD_L = 16
const PAD_R = 6
const WIDE_PAD_L = 14
const WIDE_PAD_R = 8

export default function Nav() {
  const [active, setActive] = useState('Home')
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [inset, setInset] = useState(0)
  const innerRef = useRef(null)
  const leftRef = useRef(null)
  const pillRef = useRef(null)
  const rightRef = useRef(null)

  // Measure how far each side must travel to form the centred pill.
  // Only transforms (and the bg layer's edges) animate, so nothing reflows.
  useLayoutEffect(() => {
    const measure = () => {
      const W = innerRef.current?.offsetWidth || 0
      const pill = pillRef.current?.offsetWidth || 0
      if (!pill) return setInset(0) // mobile: no centre pill, keep full width
      const C = PAD_L + leftRef.current.offsetWidth + GAP + pill + GAP + rightRef.current.offsetWidth + PAD_R
      setInset(Math.max(0, Math.round((W - C) / 2)))
    }
    measure()
    const ro = new ResizeObserver(measure)
    ;[innerRef, leftRef, pillRef, rightRef].forEach((r) => r.current && ro.observe(r.current))
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    // Small hysteresis band so the bar never flickers around one threshold,
    // but expands as soon as you are back near the top.
    const onScroll = () => {
      const y = window.scrollY
      setScrolled((s) => (s ? y > 36 : y > 64))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const ids = links.map((l) => l.href.slice(1))
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const l = links.find((x) => x.href === `#${e.target.id}`)
            if (l) setActive(l.label)
          }
        })
      },
      { rootMargin: '-45% 0px -50% 0px' }
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])

  return (
    <motion.header
      className={`nav ${scrolled ? 'nav--scrolled' : ''}`}
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, ease }}
    >
      <motion.div
        ref={innerRef}
        className="nav__inner"
        initial={false}
        animate={{ y: scrolled ? 0 : 8 }}
        transition={morph}
      >
        <motion.span
          className="nav__bg"
          aria-hidden="true"
          initial={false}
          animate={{
            left: scrolled ? inset : 0,
            right: scrolled ? inset : 0,
            opacity: scrolled ? 1 : 0,
          }}
          transition={{ ...morph, opacity: { duration: 0.4, ease: 'easeOut' } }}
        />
        <motion.div
          ref={leftRef}
          className="nav__side"
          initial={false}
          animate={{ x: scrolled ? inset + PAD_L - WIDE_PAD_L : 0 }}
          transition={morph}
        >
          <Logo />
        </motion.div>
        <nav ref={pillRef} className="nav__pill" aria-label="Main">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className={`nav__link ${active === l.label ? 'is-active' : ''}`}
              onClick={() => setActive(l.label)}
            >
              {active === l.label && (
                <motion.span layoutId="nav-active" className="nav__active" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />
              )}
              <span className="nav__label">{l.label}</span>
            </a>
          ))}
        </nav>
        <motion.div
          ref={rightRef}
          className="nav__side nav__side--right"
          initial={false}
          animate={{ x: scrolled ? -(inset + PAD_R - WIDE_PAD_R) : 0 }}
          transition={morph}
        >
          <a href="#pricing" className="btn btn--white nav__login">
            Login
          </a>
          <button className={`nav__burger ${open ? 'is-open' : ''}`} onClick={() => setOpen((o) => !o)} aria-label="Toggle menu" aria-expanded={open}>
            <span />
            <span />
          </button>
        </motion.div>
      </motion.div>
      <AnimatePresence>
        {open && (
          <motion.div
            className="nav__mobile"
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.35, ease }}
          >
            {links.map((l) => (
              <a key={l.label} href={l.href} onClick={() => setOpen(false)}>
                {l.label}
              </a>
            ))}
            <a href="#pricing" className="btn btn--blue" onClick={() => setOpen(false)}>
              Login
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
