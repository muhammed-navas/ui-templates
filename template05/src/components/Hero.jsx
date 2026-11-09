import { useRef } from 'react'
import Blob from './Blob.jsx'
import { Icon } from './icons.jsx'
import { useScrollProgress } from './motion.jsx'

// each blob drifts its own way as the page scrolls
const blobs = [
  { color: 'purple', face: 'sleepy', dx: -70, dy: 10, r: -14 },
  { color: 'mint', face: 'curious', dx: 80, dy: -20, r: 12, track: true },
  { color: 'coral', face: 'wink', dx: -100, dy: 110, r: -10, track: true },
  { color: 'yellow', face: 'surprised', dx: 70, dy: 180, r: 16, track: true },
]

const lines = ['Clothes for kids', 'who never', 'sit still.']

export default function Hero() {
  const ref = useRef(null)
  useScrollProgress(ref, (r) => -r.top / r.height)

  return (
    <section className="hero" id="top" ref={ref}>
      <div className="container hero__inner">
        <div className="hero__copy">
          <h1 className="hero__title" aria-label={lines.join(' ')}>
            {lines.map((l, i) => (
              <span className="line" key={l} aria-hidden="true">
                <span style={{ '--d': `${0.1 + i * 0.12}s` }}>
                  {i === 2 ? (
                    <span className="squiggle">
                      {l}
                      <svg viewBox="0 0 300 24" preserveAspectRatio="none">
                        <path d="M3 14 C 30 2, 50 24, 78 12 S 130 2, 156 13 S 210 24, 236 11 S 282 4, 297 12" />
                      </svg>
                    </span>
                  ) : (
                    l
                  )}
                </span>
              </span>
            ))}
          </h1>

          <p className="hero__lead fade-up" style={{ '--d': '0.55s' }}>
            Soft organic cotton, colours that survive the wash, and fits that last an extra season.
            Designed in a tiny Portland studio by two parents who got tired of scratchy tags.
          </p>

          <div className="hero__ctas fade-up" style={{ '--d': '0.7s' }}>
            <a href="#shop" className="btn btn--dark">
              Shop the autumn drop <Icon.arrow width="18" height="18" />
            </a>
            <a href="#how" className="link">How ordering works</a>
          </div>

          <ul className="hero__meta fade-up" style={{ '--d': '0.85s' }}>
            <li>Ages 0–10</li>
            <li>Ships in 2 days</li>
            <li>60-day returns</li>
          </ul>
        </div>

        <div className="hero__art">
          <div className="hero__grid">
            {blobs.map((b, i) => (
              <div key={b.color} className="hb px" style={{ '--dx': `${b.dx}px`, '--dy': `${b.dy}px`, '--r': `${b.r}deg` }}>
                <div className="hb__in" style={{ '--d': `${0.25 + i * 0.12}s` }}>
                  <Blob color={b.color} face={b.face} size={210} float track={b.track} delay={i * 0.8} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <a href="#why" className="hero__scroll" aria-label="Scroll down">
        <span />
      </a>
    </section>
  )
}
