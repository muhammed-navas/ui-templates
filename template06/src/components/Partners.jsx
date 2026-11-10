import { PARTNERS } from '../data.js'
import { Reveal, SplitText } from './motion.jsx'

/* Small abstract marks for the fictional airline wordmarks */
const MARKS = {
  nova: (
    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
      <defs>
        <linearGradient id="pn-nova" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffb200" />
          <stop offset=".5" stopColor="#ff3d6e" />
          <stop offset="1" stopColor="#5b4bff" />
        </linearGradient>
      </defs>
      <path d="M12 2a10 10 0 1 0 10 10H12z" fill="url(#pn-nova)" />
    </svg>
  ),
  cirrus: (
    <svg width="30" height="22" viewBox="0 0 30 22" aria-hidden="true">
      <path d="M2 18C9 17 16 12 20 2c1 6-1 11-5 14 5-1 9-4 13-9-2 8-9 13-18 13-3 0-6-1-8-2z" fill="#c8a03c" />
    </svg>
  ),
  altura: (
    <svg width="28" height="22" viewBox="0 0 28 22" aria-hidden="true">
      <g fill="none" stroke="#7b1630" strokeWidth="2" strokeLinecap="round">
        <path d="M4 18 18 4M9 18 23 4M14 18 26 6" />
      </g>
    </svg>
  ),
  horiz: (
    <svg width="30" height="22" viewBox="0 0 30 22" aria-hidden="true">
      <path d="M2 20C10 18 20 10 28 2c-3 9-11 17-26 18z" fill="#e63b2e" />
      <path d="M8 20c7-1 13-5 18-10-3 6-9 10-18 10z" fill="#ffc21a" />
    </svg>
  ),
  nimbus: (
    <svg width="40" height="18" viewBox="0 0 40 18" aria-hidden="true">
      <path d="M2 12C12 2 28 2 38 8 26 5 14 7 2 12z" fill="#1d5fd1" />
      <path d="M6 15c9-5 20-6 30-3-10-1-20 0-30 3z" fill="#7fb0ff" />
    </svg>
  ),
}

export default function Partners() {
  return (
    <section className="section partners" id="partners">
      <div className="container">
        <div className="shead shead--light">
          <h2 className="shead__title">
            <SplitText as="span" text="Featured Partners" className="shead__line" />
          </h2>
          <Reveal delay={0.2} y={12}>
            <p className="shead__sub">
              Domestic &amp; international flight
              <br /> partners for you
            </p>
          </Reveal>
        </div>

        <Reveal className="plogos" y={20}>
          {PARTNERS.map((p, i) => (
            <span key={p.name} className={`plogo plogo--${p.style}`} style={{ '--i': i }}>
              {MARKS[p.style] && p.style === 'nova' && MARKS.nova}
              <span className="plogo__name">
                {p.name}
                {p.tag && <small>{p.tag}</small>}
              </span>
              {MARKS[p.style] && p.style !== 'nova' && MARKS[p.style]}
            </span>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
