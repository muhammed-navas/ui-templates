import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef, useState } from 'react'
import { Chevron, Spark } from './icons'
import { ease } from './motion'

const word = 'Template01'

export default function Footer() {
  const ref = useRef(null)
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  const yBg = useTransform(scrollYProgress, [0, 1], ['-12%', '0%'])

  return (
    <footer className="footer" ref={ref}>
      {/* full-bleed sky + daisy photo (public/images/footer-bg.jpg), softly blurred, gentle parallax */}
      <motion.div className="footer-bg" style={{ y: yBg }} aria-hidden="true" />
      <div className="footer-overlay" aria-hidden="true" />

      <div className="container footer-top">
        <motion.div className="footer-brand" initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.9, ease }}>
          <span className="logo">
            <Spark size={24} />
          </span>
          Optivolt AI
        </motion.div>
        <motion.p className="footer-tagline" initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.9, ease }}>
          Unlock the doors to your future home by subscribing to our premier eco-tech website!
        </motion.p>
      </div>

      <div className="container">
        <div className="footer-panel">
          <div className="footer-row">
            <p>Smarter energy optimization powered by real-time data and intelligent automation. Built for modern enterprises and scalable infrastructure.</p>
            <form
              className="subscribe"
              onSubmit={(e) => {
                e.preventDefault()
                if (email) setSent(true)
              }}
            >
              <input type="email" required placeholder={sent ? 'Thanks — you’re subscribed!' : 'Enter your email'} value={sent ? '' : email} onChange={(e) => setEmail(e.target.value)} aria-label="Email address" />
              <button type="submit" aria-label="Subscribe">
                <Chevron />
              </button>
            </form>
          </div>

          <nav className="footer-links">
            {['Home', 'Platform', 'Solutions', 'Insights', 'Pricing'].map((l) => (
              <a key={l} href={`#${l.toLowerCase()}`}>
                {l}
              </a>
            ))}
          </nav>
          <div className="footer-legal">
            <span>All Copyright Reserved. ©Optivolt 2026</span>
            <nav>
              <a href="#">Terms Of Use</a>
              <a href="#">Privacy</a>
              <a href="#">Site Index</a>
            </nav>
          </div>

          {/* the container (not the shifted letters) is observed, so clipping can't block the trigger */}
          <motion.div
            className="footer-word"
            aria-hidden="true"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ staggerChildren: 0.06 }}
          >
            {Array.from(word).map((ch, i) => (
              <motion.span
                key={i}
                style={{ display: 'inline-block', whiteSpace: 'pre' }}
                variants={{ hidden: { y: '60%', opacity: 0 }, show: { y: 0, opacity: 1 } }}
                transition={{ duration: 1.1, ease }}
              >
                {ch}
              </motion.span>
            ))}
          </motion.div>
        </div>
      </div>
    </footer>
  )
}
