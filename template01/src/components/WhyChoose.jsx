import { motion } from 'framer-motion'
import { Cog, Leaf, Stars, Bolt } from './icons'
import { Reveal, SplitText, WordReveal, ease } from './motion'

// `area` places each card on the staggered 3-column grid (see .why-grid in styles.css)
const items = [
  { area: 'live', icon: <Cog />, title: 'Live in Weeks, Not Months', text: 'Rapid deployment with seamless integration into your existing energy infrastructure.' },
  { area: 'accuracy', icon: <Stars />, title: 'Enterprise-Grade Accuracy', text: 'AI-driven calculations verified against real-time system data and operational benchmarks.' },
  { area: 'ops', icon: <Bolt />, title: 'Operational Efficiency at Scale', text: 'Optimize energy usage across single or multi-site environments without added complexity.' },
  { area: 'impact', icon: <Leaf />, title: 'Sustainability with Measurable Impact', text: 'Track carbon reduction, cost savings, and efficiency improvements with transparent reporting.' },
]

export default function WhyChoose() {
  return (
    <section className="why">
      <div className="container">
        <motion.div
          className="why-card"
          initial={{ opacity: 0, y: 60, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: '0px 0px -10% 0px' }}
          transition={{ duration: 1.2, ease }}
        >
          {/* background photo (public/images/why-bg.jpg) — static, no parallax */}
          <div className="why-bg" aria-hidden="true" />
          <div className="why-overlay" aria-hidden="true" />

          <div className="why-head">
            <Reveal>
              <span className="eyebrow eyebrow--glass">Why Choose Optivolt</span>
            </Reveal>
            <SplitText as="h2" className="h-section" text={['Built for Precision.', 'Designed for Performance.']} />
            <WordReveal className="lead" delay={0.3}>
              Optivolt connects directly with your existing infrastructure to deliver unified energy intelligence without disruption.
            </WordReveal>
          </div>

          <div className="why-grid">
            <Reveal className="why-note" delay={0.2} y={20}>
              Join 1,200+ companies turning daily commutes into verified climate impact.
            </Reveal>
            {items.map((it, i) => (
              <motion.div
                key={it.title}
                className={`why-item why-item--${it.area}`}
                initial={{ opacity: 0, y: 50, filter: 'blur(10px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, margin: '0px 0px -10% 0px' }}
                transition={{ duration: 0.9, ease, delay: i * 0.1 }}
              >
                <span className="ico">{it.icon}</span>
                <h4>{it.title}</h4>
                <p>{it.text}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
