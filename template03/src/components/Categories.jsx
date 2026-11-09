import { motion } from 'framer-motion'
import { SplitHeading, Reveal, stagger, rise } from './motion.jsx'
import { categories } from '../data.js'

export default function Categories() {
  return (
    <section className="section section--tight">
      <div className="container">
        <div className="section-head section-head--center">
          <Reveal as="p" className="eyebrow">What We Offer</Reveal>
          <SplitHeading className="h2" text="Beauty That Goes Deeper" />
        </div>
        <motion.div className="cats" variants={stagger(0.12)} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
          {categories.map((c) => (
            <motion.a key={c.title} href="#" className="cat" variants={rise}>
              <img src={c.image} alt={c.title} loading="lazy" style={{ objectPosition: c.pos }} />
              <span className="cat__shade" />
              <h3>{c.title}</h3>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
