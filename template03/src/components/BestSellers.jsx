import { motion } from 'framer-motion'
import { ArrowUpRight, Bag } from './Icons.jsx'
import { SplitHeading, Reveal, stagger, rise } from './motion.jsx'
import Bottle from './Bottle.jsx'
import { products } from '../data.js'

export default function BestSellers() {
  return (
    <section className="section" id="shop">
      <div className="container">
        <div className="section-head section-head--split">
          <div>
            <Reveal as="p" className="eyebrow">Our Formulas</Reveal>
            <SplitHeading className="h2" text="Best Selling Products" />
          </div>
          <Reveal delay={0.2}>
            <a href="#" className="btn btn--white btn--chip">
              View All Products <span className="chip-ico"><ArrowUpRight /></span>
            </a>
          </Reveal>
        </div>

        <motion.div className="products" variants={stagger(0.1)} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
          {products.map((p) => (
            <motion.article key={p.id} className="product" variants={rise}>
              <span className="badge">{p.badge}</span>
              <div className="product__stage">
                <Bottle tone={p.tone} alt={`${p.name} bottle`} />
                <span className="product__shadow" />
              </div>
              <div className="product__info">
                <h3>{p.name}</h3>
                <span className="product__price">${p.price}</span>
              </div>
              <button className="cart-btn"><Bag width="14" height="14" /> Add To Cart</button>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
