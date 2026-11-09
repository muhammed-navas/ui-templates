import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { Chevron } from './icons'
import { Counter, Reveal, SplitText, ease } from './motion'

const metrics = [
  { v: <Counter to={32} suffix="%" />, l: 'Average Cost Reduction' },
  { v: <>±<Counter to={5} suffix="%" /></>, l: 'Forecast Accuracy' },
  { v: <><Counter to={24} />/7</>, l: 'AI Monitoring' },
  { v: <><Counter to={2.4} decimals={1} /> Tons</>, l: <>Average Monthly CO<sub>2</sub> Reduction</> },
]

const faqs = [
  { q: 'How long does implementation take?', a: 'Most organizations are live within 2–4 weeks. Our team handles meter and BMS integration, data validation and dashboard setup, so your operations keep running without disruption.' },
  { q: 'How does Optivolt collect and analyze energy data?', a: 'Optivolt connects with smart meters, HVAC, BMS, and IoT sensors for real-time energy data. Our AI analyzes usage, detects inefficiencies, and provides optimization insights.' },
  { q: 'Does Optivolt require new hardware?', a: 'No. Optivolt works with the meters, sensors and building systems you already have. Where data gaps exist we recommend low-cost plug-and-play sensors.' },
  { q: 'How secure is our energy data?', a: 'All data is encrypted in transit and at rest, access is role-based, and our infrastructure follows SOC 2 and ISO 27001 aligned controls.' },
  { q: 'What kind of results can we expect?', a: 'Customers typically see a 15–32% reduction in energy costs within the first year, alongside measurable, audit-ready carbon reductions.' },
]

export default function MetricsFaq() {
  const [open, setOpen] = useState(1)
  return (
    <section className="section" id="contact" style={{ paddingTop: 40 }}>
      <div className="container">
        <Reveal>
          <span className="eyebrow">Performance Matrices</span>
        </Reveal>
        <div className="metrics">
          {metrics.map((m, i) => (
            <Reveal key={i} className="metric" delay={i * 0.1}>
              <strong className="metric-value">{m.v}</strong>
              <span className="metric-label">{m.l}</span>
            </Reveal>
          ))}
        </div>

        <div className="faq-grid" style={{ marginTop: 100 }}>
          <div>
            <Reveal>
              <span className="eyebrow">Frequently Ask Questions</span>
            </Reveal>
            <SplitText as="h2" className="h-section" style={{ marginTop: 26 }} text={['Got Questions?', 'We’ve Got', 'Energy Answers']} />
          </div>
          <div>
            {faqs.map((f, i) => {
              const isOpen = open === i
              return (
                <Reveal key={f.q} className={`faq-item ${isOpen ? 'open' : ''}`} delay={i * 0.06} y={20}>
                  <button className="faq-q" onClick={() => setOpen(isOpen ? -1 : i)} aria-expanded={isOpen}>
                    {f.q}
                    <Chevron />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        className="faq-a"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.5, ease }}
                      >
                        <p>{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </Reveal>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
