import { motion } from 'framer-motion'
import { SplitHeading, Reveal, stagger, rise } from './motion.jsx'
import { Atom } from './Icons.jsx'
import { ingredients } from '../data.js'

export default function Ingredients() {
  return (
    <section className="section section--tight" id="ingredients">
      <div className="container">
        <div className="section-head section-head--center">
          <Reveal as="p" className="eyebrow">What's Inside</Reveal>
          <SplitHeading className="h2" text="Ingredients Spotlight" />
        </div>
        <motion.div className="ings" variants={stagger(0.12)} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
          {ingredients.map((g) => (
            <motion.article key={g.title} className="ing" variants={rise}>
              <img src={g.image} alt="" loading="lazy" />
              <span className="ing__tint" />
              <div className="ing__panel">
                <h3><span className="ing__ico"><Atom /></span>{g.title}</h3>
                <p>{g.text}</p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
