import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Logo, Mail, ArrowUpRight, ArrowLeft, ArrowRight, Social } from './Icons.jsx'
import { Reveal, ease } from './motion.jsx'
import Bottle from './Bottle.jsx'
import { img } from '../data.js'

const tones = ['graphite', 'teal', 'lilac', 'frost']
const socials = [
  ['Facebook', Social.Facebook], ['Instagram', Social.Instagram], ['Instagram', Social.Instagram],
  ['Twitter', Social.Twitter], ['Tik Tok', Social.TikTok], ['Linkedin', Social.LinkedIn],
]

export default function Footer() {
  const [i, setI] = useState(0)
  const [dir, setDir] = useState(1)
  const [sent, setSent] = useState(false)
  const go = (d) => { setDir(d); setI((v) => (v + d + tones.length) % tones.length) }

  return (
    <footer className="footer">
      <Reveal className="footer__frame" y={50} amount={0.1}>
        <div className="footer__brand">
          <div className="footer__logo"><Logo /></div>
          <div className="footer__news">
            <h3>Collect With Purpose. Invest With Confidence.</h3>
            <div className="avatars">
              {[1, 2, 3].map((n) => <img key={n} src={img(`avatar-${n}`)} alt="" />)}
              <span>Join 12k+ glow seekers</span>
            </div>
            <form className="subscribe" onSubmit={(e) => { e.preventDefault(); setSent(true) }}>
              <Mail />
              <input type="email" required placeholder={sent ? 'Thanks — you’re in!' : 'your@email.com'} aria-label="Email address" />
              <button aria-label="Subscribe"><ArrowUpRight /></button>
            </form>
          </div>
          <ul className="footer__social">
            {socials.map(([name, Ico], k) => (
              <li key={k}><a href="#"><Ico /> {name}</a></li>
            ))}
          </ul>
        </div>

        <div className="footer__showcase">
          <nav className="footer__nav">
            {[['Shop', '/#shop'], ['Collection', '/#shop'], ['Our Philosophy', '/our-philosophy/'], ['Ingredients', '/#ingredients'], ['Contact', '#']].map(([l, h]) => <a key={l} href={h}>{l}</a>)}
          </nav>
          <div className="footer__stage">
            <button className="round-btn round-btn--light footer__arrow" aria-label="Previous" onClick={() => go(-1)}><ArrowLeft /></button>
            <AnimatePresence mode="popLayout" custom={dir}>
              <motion.div
                key={tones[i]}
                className="footer__bottle"
                custom={dir}
                initial={{ opacity: 0, x: dir * 80, rotate: dir * 8, filter: 'blur(6px)' }}
                animate={{ opacity: 1, x: 0, rotate: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, x: dir * -80, rotate: dir * -8, filter: 'blur(6px)' }}
                transition={{ duration: 0.7, ease }}
              >
                <Bottle tone={tones[i]} />
              </motion.div>
            </AnimatePresence>
            <button className="round-btn round-btn--light footer__arrow footer__arrow--next" aria-label="Next" onClick={() => go(1)}><ArrowRight /></button>
            <div className="dots footer__dots">
              {tones.map((t, k) => <button key={t} aria-label={`Show ${t}`} className={`dot ${k === i ? 'is-active' : ''}`} onClick={() => { setDir(k > i ? 1 : -1); setI(k) }} />)}
            </div>
          </div>
        </div>

        <div className="footer__bar">
          <span>© 2026 OXMIO. All rights reserved.</span>
          <div>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms &amp; Conditions</a>
            <a href="#">Cookie Policy</a>
          </div>
        </div>
      </Reveal>
    </footer>
  )
}
