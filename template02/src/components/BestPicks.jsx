import { motion } from 'framer-motion'
import SectionHead from './SectionHead.jsx'
import { PhotoReveal, ease } from './motion.jsx'
import { picks } from '../data.js'

const tiles = [
  { key: 'books', cls: 'b-books', alt: 'Stacked design books on a rustic side table', tag: 'Coffee Table Books' },
  { key: 'diffuser', cls: 'b-diffuser', alt: 'Amber glass aroma bottle on a turned wood stand', tag: 'Home Fragrance' },
  { key: 'bed', cls: 'b-bed', alt: 'Bed dressed with rust and striped linen cushions', tag: 'Bedding' },
  { key: 'basket', cls: 'b-basket', alt: 'Bright bedroom with woven baskets and rattan screen', tag: 'Woven Storage' },
  { key: 'vase', cls: 'b-vase', alt: 'Speckled stoneware planters in cream and caramel', tag: 'Ceramics' },
]

export default function BestPicks() {
  return (
    <section className="section">
      <div className="container">
        <SectionHead>
          Best Picks For <span className="accent">Your Home</span>
        </SectionHead>

        <div className="bento">
          <PhotoReveal src={picks.living} alt="Soft grey sofa with knit throw and linen cushion" className="b-living hover-zoom shade">
            <motion.div
              className="overlay-text"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease, delay: 0.5 }}
            >
              <h3>Living Room Essentials</h3>
              <p>Stylish pieces for a more comfortable home.</p>
              <a href="#" className="btn btn-light btn-sm">Shop Now</a>
            </motion.div>
          </PhotoReveal>

          {tiles.map((t, i) => (
            <PhotoReveal key={t.key} src={picks[t.key]} alt={t.alt} className={`${t.cls} hover-zoom`} delay={0.08 * (i + 1)}>
              <span className="tag">{t.tag}</span>
            </PhotoReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
