import { motion } from 'framer-motion'
import { Logo } from './Icons.jsx'
import { Reveal, ease } from './Motion.jsx'

const cols = [
  { t: 'Product', l: ['Features', 'Pricing', 'Integrations'] },
  { t: 'Company', l: ['About us', 'Careers', 'Contact'] },
  { t: 'Resources', l: ['Help Center', 'Documentation', 'Blog'] },
]

const s = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' }
const socials = [
  { n: 'Instagram', i: <svg width="16" height="16" viewBox="0 0 24 24" {...s}><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r=".6" fill="currentColor" /></svg> },
  { n: 'Facebook', i: <svg width="16" height="16" viewBox="0 0 24 24" {...s}><circle cx="12" cy="12" r="9" /><path d="M13.5 21v-7.5H16M13.5 21v-9c0-1.7.8-2.5 2.5-2.5h1M10.5 13.5h3" /></svg> },
  { n: 'YouTube', i: <svg width="16" height="16" viewBox="0 0 24 24" {...s}><rect x="3" y="5" width="18" height="14" rx="4" /><path d="m10.5 9.5 4 2.5-4 2.5z" fill="currentColor" /></svg> },
  { n: 'X', i: <svg width="15" height="15" viewBox="0 0 24 24" {...s}><path d="M4 4l16 16M20 4 4 20" /></svg> },
]

export default function Footer() {
  return (
    <footer className="footer-wrap">
      <div className="footer">
        <motion.div
          className="footer__mark"
          aria-hidden="true"
          initial={{ y: 120, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, ease }}
        >
          Flowa
        </motion.div>
        <div className="footer__top">
          <Logo />
          <div className="footer__socials">
            {socials.map((x) => (
              <a key={x.n} href="#top" aria-label={x.n}>
                {x.i}
              </a>
            ))}
          </div>
        </div>
        <div className="footer__mid">
          <Reveal as="p" className="muted footer__about">
            A smarter CRM built to help sales teams manage relationships, move deals forward, and close with confidence.
          </Reveal>
          <div className="footer__cols">
            {cols.map((c, i) => (
              <Reveal key={c.t} delay={i * 0.08} className="footer__col">
                <b>{c.t}</b>
                {c.l.map((l) => (
                  <a key={l} href="#top">
                    {l}
                  </a>
                ))}
              </Reveal>
            ))}
          </div>
        </div>
        <div className="footer__bottom">
          <span>© 2026 Flowa. All rights reserved.</span>
          <div>
            <a href="#top">Privacy Policy</a>
            <a href="#top">Term &amp; Condition</a>
            <a href="#top">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
