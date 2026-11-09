import { motion } from 'framer-motion'
import { Battery, Building, Fan, Gauge, Sensor, Spark, Sun } from './icons'
import { Reveal, SplitText, WordReveal, ease } from './motion'

// positions in % of the stage
const pills = [
  { label: 'Smart Meters', icon: <Gauge />, x: 10, y: 10 },
  { label: 'BMS', icon: <Building />, x: 88, y: 10 },
  { label: 'HVAC Systems', icon: <Fan />, x: 8, y: 88 },
  { label: 'Battery Storage', icon: <Battery />, x: 90, y: 88 },
  { label: 'Solar Panels', icon: <Sun />, x: 26, y: 62 },
  { label: 'IoT Sensors', icon: <Sensor />, x: 76, y: 62 },
]

export default function Integrations() {
  return (
    <section className="integrations" id="pricing">
      <div className="container" style={{ position: 'relative' }}>
        <div className="section-head">
          <Reveal>
            <span className="eyebrow">Integrations</span>
          </Reveal>
          <SplitText as="h2" className="h-section" text={['Optivolt Integrates Seamlessly', 'Across Your Energy Systems']} stagger={0.016} />
          <WordReveal className="lead" delay={0.3}>
            Optivolt connects directly with your existing infrastructure to deliver unified energy intelligence without disruption.
          </WordReveal>
        </div>

        <div className="int-stage">
          {/* rings */}
          {[520, 380, 240].map((s, i) => (
            <motion.div
              key={s}
              className="int-ring"
              style={{ width: s, height: s, marginLeft: -s / 2, marginTop: -s / 2 }}
              initial={{ opacity: 0, scale: 0.6 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, ease, delay: 0.2 + i * 0.15 }}
            />
          ))}
          {/* pulsing ripple */}
          <motion.div
            className="int-ring"
            style={{ width: 140, height: 140, marginLeft: -70, marginTop: -70, background: 'none', boxShadow: '0 0 0 1px rgba(91,130,180,.35)' }}
            animate={{ scale: [1, 3.6], opacity: [0.6, 0] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: 'easeOut' }}
          />

          {/* connectors */}
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
            {pills.map((p, i) => {
              const midX = (p.x + 50) / 2
              const d = `M50 50 L${midX} 50 L${midX} ${p.y} L${p.x} ${p.y}`
              return (
                <g key={p.label}>
                  <motion.path
                    d={d}
                    fill="none"
                    stroke="#c9d6e6"
                    strokeWidth="1.2"
                    vectorEffect="non-scaling-stroke"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.4, ease, delay: 0.5 + i * 0.1 }}
                  />
                  <motion.path
                    d={d}
                    fill="none"
                    stroke="#5b82b4"
                    strokeWidth="1.5"
                    vectorEffect="non-scaling-stroke"
                    strokeDasharray="0.06 1"
                    pathLength="1"
                    animate={{ strokeDashoffset: [1, 0] }}
                    transition={{ duration: 2.6, repeat: Infinity, ease: 'linear', delay: i * 0.4 }}
                    style={{ opacity: 0.8 }}
                  />
                </g>
              )
            })}
          </svg>

          {pills.map((p, i) => (
            <motion.div
              key={p.label}
              className="int-pill"
              style={{ left: `${p.x}%`, top: `${p.y}%`, x: '-50%', y: '-50%' }}
              initial={{ opacity: 0, scale: 0.7 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease, delay: 1 + i * 0.08 }}
            >
              <span className="ico">{p.icon}</span>
              {p.label}
            </motion.div>
          ))}

          <motion.div
            className="int-core"
            initial={{ scale: 0, rotate: -90 }}
            whileInView={{ scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease, delay: 0.4 }}
          >
            <motion.span animate={{ rotate: 360 }} transition={{ duration: 18, repeat: Infinity, ease: 'linear' }} style={{ display: 'grid' }}>
              <Spark size={48} />
            </motion.span>
          </motion.div>
        </div>
      </div>
      <style>{`@media (max-width: 860px){.int-pill{font-size:12px;padding:4px 10px 4px 4px}.int-pill .ico{width:24px;height:24px}}`}</style>
    </section>
  )
}
