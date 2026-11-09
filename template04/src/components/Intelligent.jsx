import { motion } from 'framer-motion'
import { Reveal, stagger, item } from './Motion.jsx'
import { Sparkle, I } from './Icons.jsx'

function EmbossTriangle() {
  return (
    <svg viewBox="0 0 200 180" className="emboss">
      <defs>
        <filter id="emb1" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="-4" dy="-4" stdDeviation="3" floodColor="#fff" floodOpacity="1" />
          <feDropShadow dx="5" dy="6" stdDeviation="5" floodColor="#c9c9cf" floodOpacity=".9" />
        </filter>
      </defs>
      <g filter="url(#emb1)" fill="none" stroke="#f1f1f3" strokeLinejoin="round" strokeLinecap="round">
        <path d="M100 14 188 166H12z" strokeWidth="14" />
        <path d="M100 58 150 146H50z" strokeWidth="12" />
        <circle cx="100" cy="116" r="15" strokeWidth="9" />
      </g>
    </svg>
  )
}

function EmbossWave() {
  const bars = [30, 56, 90, 120, 90, 56, 30]
  return (
    <svg viewBox="0 0 200 160" className="emboss">
      <defs>
        <filter id="emb2" x="-20%" y="-30%" width="140%" height="160%">
          <feDropShadow dx="-3" dy="-3" stdDeviation="2.5" floodColor="#fff" floodOpacity="1" />
          <feDropShadow dx="4" dy="5" stdDeviation="4" floodColor="#c9c9cf" floodOpacity=".9" />
        </filter>
      </defs>
      <g filter="url(#emb2)" stroke="#f1f1f3" strokeLinecap="round" strokeWidth="13">
        {bars.map((h, i) => (
          <line key={i} className="wave-bar" style={{ animationDelay: `${i * 0.12}s` }} x1={100 - h / 2} x2={100 + h / 2} y1={20 + i * 20} y2={20 + i * 20} />
        ))}
      </g>
    </svg>
  )
}

function EmbossRings() {
  return (
    <svg viewBox="0 0 200 200" className="emboss emboss--spin">
      <defs>
        <filter id="emb3" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="-3" dy="-3" stdDeviation="2.5" floodColor="#fff" floodOpacity="1" />
          <feDropShadow dx="4" dy="5" stdDeviation="4" floodColor="#c9c9cf" floodOpacity=".9" />
        </filter>
      </defs>
      <g filter="url(#emb3)" fill="none" stroke="#f1f1f3" strokeLinecap="round">
        <circle cx="100" cy="100" r="82" strokeWidth="11" strokeDasharray="120 26 60 26 160 26" />
        <circle cx="100" cy="100" r="58" strokeWidth="11" strokeDasharray="90 22 140 22" />
        <circle cx="100" cy="100" r="34" strokeWidth="11" strokeDasharray="70 18 60 18" />
      </g>
    </svg>
  )
}

const cards = [
  { n: '02.', title: 'Less Manual Work', art: <EmbossTriangle /> },
  { n: '03.', title: 'Smarter Sales Decisions', art: <EmbossWave /> },
  { n: '04.', title: 'Built for Growing Teams', art: <EmbossRings /> },
]

export default function Intelligent() {
  return (
    <section className="section intelligent">
      <div className="container">
        <div className="intelligent__head">
          <Reveal as="h2" className="h2">
            Made for Intelligent Work
          </Reveal>
          <Reveal as="p" delay={0.1} className="muted intelligent__lead">
            Powerful AI designed to turn complex data and everyday workflows into smarter decisions and meaningful action.
          </Reveal>
        </div>

        <motion.div className="intelligent__grid" variants={stagger(0.1)} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-10% 0px' }}>
          <motion.article variants={item} className="icard icard--feature">
            <div className="icard__preview">
              <div className="ghost-board">
                <div className="ghost-board__head">
                  <span className="ghost-spark">
                    <Sparkle size={12} />
                  </span>
                  <div>
                    <b>AI Priority Leads</b>
                    <small>Ranked by buying intent</small>
                  </div>
                </div>
                <div className="ghost-cols">
                  {[0, 1, 2, 3].map((c) => (
                    <div key={c} className="ghost-col">
                      <i />
                      <i />
                      <i />
                    </div>
                  ))}
                </div>
              </div>
              <motion.div
                className="lead-pop"
                initial={{ y: 20, opacity: 0, scale: 0.94 }}
                whileInView={{ y: 0, opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 0.8, type: 'spring', bounce: 0.35 }}
              >
                <span className="lead-pop__ic">{I.building}</span>
                <div>
                  <b>Choco Inc.</b>
                  <small>high buying intent</small>
                </div>
                <span className="lead-pop__score">92%</span>
              </motion.div>
            </div>
            <h3>Intelligent by Default</h3>
            <p className="muted">Analyze context, patterns, and activity to surface insights that actually matter.</p>
          </motion.article>

          {cards.map((c) => (
            <motion.article variants={item} className="icard" key={c.n}>
              <span className="icard__num">{c.n}</span>
              <div className="icard__art">{c.art}</div>
              <h3>{c.title}</h3>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
