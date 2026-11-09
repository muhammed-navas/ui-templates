import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Reveal } from './motion.jsx'
import { Leaf, Whatsapp, Facebook, Youtube, Linkedin, Instagram } from './icons.jsx'

const cols = [
  { title: 'Shop', links: ['Living Room', 'Bedroom', 'Dining', 'Outdoor', 'New Arrivals'] },
  { title: 'About', links: ['Our Story', 'Blog', 'Careers', 'Press'] },
  { title: 'Help', links: ['Orders', 'Shipping', 'Returns & Exchanges', 'FAQ'] },
  { title: 'Policy', links: ['Terms of Use', 'Security', 'Privacy', 'Sitemap'] },
]

export default function Footer() {
  const [sent, setSent] = useState(false)

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <Reveal className="footer-brand">
            <div className="footer-logo"><Leaf /> LUMORA</div>
            <p>
              Lumora is your go-to destination for modern and timeless home decor. We bring together
              stylish pieces, premium quality and everyday comfort for a more beautiful home.
            </p>
            <h5>Subscribe to Newsletter</h5>
            <form
              className="newsletter"
              onSubmit={(e) => {
                e.preventDefault()
                setSent(true)
              }}
            >
              <input type="email" required placeholder="Email Address" aria-label="Email address" />
              <button className="btn btn-dark btn-xs" type="submit">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={sent ? 'ok' : 'go'}
                    initial={{ y: 10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -10, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                  >
                    {sent ? 'Subscribed' : 'Submit'}
                  </motion.span>
                </AnimatePresence>
              </button>
            </form>
          </Reveal>

          {cols.map((c, i) => (
            <Reveal key={c.title} className="footer-col" delay={0.08 * (i + 1)}>
              <h6>{c.title}</h6>
              <ul>
                {c.links.map((l) => (
                  <li key={l}><a href="#">{l}</a></li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <div className="footer-bottom">
          <span>Copyright © 2025 Lumora. All Rights Reserved.</span>
          <div className="socials">
            <a href="#" aria-label="WhatsApp"><Whatsapp /></a>
            <a href="#" aria-label="Facebook"><Facebook /></a>
            <a href="#" aria-label="YouTube"><Youtube /></a>
            <a href="#" aria-label="LinkedIn"><Linkedin /></a>
            <a href="#" aria-label="Instagram"><Instagram /></a>
          </div>
        </div>
      </div>
    </footer>
  )
}
