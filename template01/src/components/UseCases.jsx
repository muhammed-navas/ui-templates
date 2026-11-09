import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { images } from '../assets'
import Img from './Img'
import { ArrowUpRight, Chevron } from './icons'
import { SplitText, WordReveal, ease } from './motion'

const cases = [
  { title: 'Commercial Buildings', text: 'Optimize HVAC, lighting, and operational energy usage across multi-floor offices with centralized AI monitoring.', cta: 'Explore Buildings', img: images.commercial, bg: 'linear-gradient(160deg,#2a5bd7,#89b4f0)' },
  { title: 'Retail & Campus Networks', text: 'Track distributed energy usage across multiple locations with unified dashboards and AI-driven forecasting.', cta: 'Explore Campuses', img: images.campus, bg: 'linear-gradient(160deg,#2b2f3a,#7a4b63)' },
  { title: 'Industrial Facilities', text: 'Balance heavy machinery loads, cut peak demand charges and predict maintenance before downtime happens.', cta: 'Explore Industry', img: images.industrial, bg: 'linear-gradient(160deg,#3b4a5e,#a7b6c8)' },
  { title: 'Data Centers', text: 'Monitor cooling efficiency and PUE in real time, and shift workloads to the cleanest, cheapest energy windows.', cta: 'Explore Data Centers', img: images.datacenter, bg: 'linear-gradient(160deg,#1b2a42,#5b82b4)' },
]

export default function UseCases() {
  const [active, setActive] = useState(0)
  const next = () => setActive((a) => (a + 1) % cases.length)
  const prev = () => setActive((a) => (a - 1 + cases.length) % cases.length)

  useEffect(() => {
    const t = setInterval(next, 6000)
    return () => clearInterval(t)
  }, [active])

  const second = (active + 1) % cases.length

  return (
    <section className="section" id="insights" style={{ overflow: 'hidden' }}>
      <div className="container uc-grid">
        <div>
          <SplitText as="h2" className="h-section" text={['Built for Every', 'Energy-Intensive', 'Environment']} />
          <div className="uc-steps">
            {cases.map((_, i) => (
              <button key={i} className={i === active ? 'active' : ''} onClick={() => setActive(i)}>
                {String(i + 1).padStart(2, '0')}
              </button>
            ))}
          </div>
          <WordReveal className="lead" delay={0.2}>
            From commercial offices to large-scale industrial facilities, Optivolt adapts to complex energy systems and delivers intelligent optimization at scale.
          </WordReveal>
        </div>

        <div className="uc-track">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div
              key={`a${active}`}
              className="uc-card"
              style={{ width: 'min(400px, 100%)', height: 560, background: cases[active].bg }}
              initial={{ opacity: 0, x: 120, scale: 0.92 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -120, scale: 0.92 }}
              transition={{ duration: 0.9, ease }}
            >
              <Img src={cases[active].img} alt={cases[active].title} style={{ position: 'absolute', inset: 0 }} />
              <div className="shade" />
              <div className="content" style={{ top: 28 }}>
                <motion.h4 initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3, duration: 0.8, ease }}>
                  {cases[active].title}
                </motion.h4>
                <motion.p initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.4, duration: 0.8, ease }}>
                  {cases[active].text}
                </motion.p>
              </div>
              <div className="content" style={{ bottom: 28 }}>
                <a href="#contact" className="btn btn--light btn--sm">
                  {cases[active].cta}
                  <span className="btn-icon">
                    <ArrowUpRight size={13} />
                  </span>
                </a>
              </div>
            </motion.div>

            <motion.div
              key={`b${second}`}
              className="uc-card uc-second"
              style={{ width: 'min(380px, 100%)', height: 470, background: cases[second].bg }}
              initial={{ opacity: 0, x: 120 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -60 }}
              transition={{ duration: 0.9, ease, delay: 0.08 }}
              onClick={next}
            >
              <Img src={cases[second].img} alt={cases[second].title} style={{ position: 'absolute', inset: 0 }} />
              <div className="shade" />
              <div className="content" style={{ bottom: 28 }}>
                <div style={{ fontSize: 12, marginBottom: 10, display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#fff' }} /> Use Cases {second + 1}
                </div>
                <h4>{cases[second].title}</h4>
                <p>{cases[second].text}</p>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="uc-arrows">
            <button aria-label="Previous" onClick={prev}>
              <Chevron dir="up" />
            </button>
            <button aria-label="Next" onClick={next}>
              <Chevron dir="down" />
            </button>
          </div>
        </div>
      </div>
      <style>{`@media (max-width: 860px){.uc-second{display:none}.uc-track{flex-direction:column}.uc-arrows{flex-direction:row}}`}</style>
    </section>
  )
}
