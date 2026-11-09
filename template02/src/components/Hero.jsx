import { motion } from 'framer-motion'
import { ArrowUpRight } from './icons.jsx'
import { MaskLines, ease } from './motion.jsx'
import { hero } from '../data.js'

const rise = (delay) => ({
  initial: { opacity: 0, y: 50 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1.1, ease, delay },
})

function HeroPhoto({ src, alt, delay, className = '', children }) {
  return (
    <motion.div
      className={`photo hover-zoom shade ${className}`}
      initial={{ clipPath: 'inset(100% 0% 0% 0% round 22px)' }}
      animate={{ clipPath: 'inset(0% 0% 0% 0% round 22px)' }}
      transition={{ duration: 1.3, ease, delay }}
    >
      <div className="photo-fill">
        <motion.img
          src={src}
          alt={alt}
          initial={{ scale: 1.25 }}
          animate={{ scale: 1.001 }}
          transition={{ duration: 1.8, ease, delay }}
        />
      </div>
      {children}
    </motion.div>
  )
}

export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero-grid">
        <h1 className="hero-title">
          <MaskLines lines={['Elevate Your Home', 'with Timeless Decor.']} delay={0.15} />
        </h1>

        <motion.p className="hero-copy" {...rise(0.45)}>
          Thoughtfully curated home decor that blends timeless style, everyday comfort, and premium
          quality for modern living.
        </motion.p>

        <div className="hero-left">
          <motion.div className="hero-cta" {...rise(0.5)}>
            <a href="#" className="btn btn-dark">Explore Collection</a>
            <a href="#" className="btn btn-outline">2025 Lookbook</a>
          </motion.div>

          <HeroPhoto src={hero.living} alt="Cream sofa with a woven throw beside dried pampas" className="hero-main" delay={0.35}>
            <span className="arrow-chip"><ArrowUpRight /></span>
            <motion.div className="overlay-text" {...rise(1.05)}>
              <h3>Living Room Collection</h3>
              <p>Stylish accents and statement pieces for a cozy, modern space.</p>
            </motion.div>
          </HeroPhoto>
        </div>

        <div className="hero-mid">
          <HeroPhoto src={hero.decor} alt="Matte white ceramic vase in soft daylight" className="hero-card" delay={0.5}>
            <motion.div className="overlay-text" {...rise(1.15)}>
              <h3>Decor Collection</h3>
              <p>Unique pieces for every corner</p>
            </motion.div>
          </HeroPhoto>

          <motion.div
            className="promo"
            initial={{ opacity: 0, y: 60, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1.1, ease, delay: 0.65 }}
            whileHover={{ y: -4 }}
          >
            <span className="pill">New Arrival</span>
            <h3>Save up to 20% on selected home decor pieces.</h3>
          </motion.div>
        </div>

        <div className="hero-right">
          <HeroPhoto src={hero.lighting} alt="Brushed brass pendant lights at different heights" className="hero-card" delay={0.62}>
            <motion.div className="overlay-text" {...rise(1.25)}>
              <h3>Lighting Collection</h3>
              <p>Create the perfect ambiance for your home.</p>
            </motion.div>
          </HeroPhoto>
        </div>
      </div>
    </section>
  )
}
