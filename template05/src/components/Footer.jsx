import { useRef, useState } from 'react'
import Blob from './Blob.jsx'
import { Icon } from './icons.jsx'
import { useScrollProgress } from './motion.jsx'

const cols = [
  { title: 'Shop', links: ['Tops', 'Bottoms', 'Dresses', 'Sleepwear', 'Accessories'] },
  { title: 'Help', links: ['Size guide', 'Shipping', 'Returns', 'Track order'] },
  { title: 'Bloop', links: ['Our story', 'Take-back', 'Journal', 'Careers'] },
]

const peekers = [
  { color: 'purple', face: 'sleepy', left: '6%', delay: 0 },
  { color: 'mint', face: 'curious', left: '30%', delay: 0.08 },
  { color: 'coral', face: 'wink', left: '54%', delay: 0.16 },
  { color: 'yellow', face: 'surprised', left: '78%', delay: 0.24 },
]

export default function Footer() {
  const [joined, setJoined] = useState(false)
  const mark = useRef(null)
  useScrollProgress(mark, (r, vh) => (vh - r.top) / (r.height * 1.1))

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <p className="footer__pitch">One email a month: new colours, restocks, and the occasional terrible joke from a five-year-old.</p>
            <form
              className="newsletter"
              onSubmit={(e) => {
                e.preventDefault()
                setJoined(true)
              }}
            >
              {joined ? (
                <span className="newsletter__ok"><Icon.check width="18" height="18" /> You’re on the list.</span>
              ) : (
                <>
                  <input type="email" required placeholder="Your email" aria-label="Email" />
                  <button className="btn btn--dark btn--sm" type="submit">Sign up</button>
                </>
              )}
            </form>
          </div>

          {cols.map((c) => (
            <div key={c.title} className="footer__col">
              <h4>{c.title}</h4>
              <ul>
                {c.links.map((l) => (
                  <li key={l}><a href="#top">{l}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer__mark" ref={mark} aria-hidden="true">
          {peekers.map((b) => (
            <div key={b.color} className="peek px" style={{ left: b.left, '--dl': b.delay }}>
              <Blob color={b.color} face={b.face} size={150} />
            </div>
          ))}
          <span className="footer__word">bloop</span>
        </div>

        <div className="footer__bottom">
          <small>© {new Date().getFullYear()} Bloop Kids Co. · Portland, Oregon</small>
          <div className="socials">
            <a href="#top" aria-label="Instagram"><Icon.instagram width="18" height="18" /></a>
            <a href="#top" aria-label="Pinterest"><Icon.pinterest width="18" height="18" /></a>
            <a href="#top" aria-label="YouTube"><Icon.youtube width="18" height="18" /></a>
          </div>
        </div>
      </div>
    </footer>
  )
}
