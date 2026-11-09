import { motion } from 'framer-motion'
import { ArrowUpRight, LogoMark, Plus } from './Icons.jsx'
import { SplitHeading, ease } from './motion.jsx'
import Bottle from './Bottle.jsx'
import { img } from '../data.js'

export default function Hero() {
  return (
    <section className="hero-wrap">
      <motion.div
        className="hero"
        initial={{ clipPath: 'inset(6% 4% 6% 4% round 40px)' }}
        animate={{ clipPath: 'inset(0% 0% 0% 0% round 26px)' }}
        transition={{ duration: 1.6, ease }}
      >
        <motion.div
          className="hero__sky"
          initial={{ scale: 1.12 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.4, ease }}
        >
          <span className="cloud cloud--1" />
          <span className="cloud cloud--2" />
          <span className="cloud cloud--3" />
          <span className="cloud cloud--4" />
        </motion.div>
        <div className="hero__shade" />
        <motion.img
          className="hero__model"
          src="/images/hero-model.webp"
          alt="Smiling woman taking an Oxmio capsule and holding the bottle"
          initial={{ opacity: 0, y: 70 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.6, ease, delay: 0.35 }}
        />

        <div className="hero__copy">
          <motion.p className="eyebrow eyebrow--light" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease, delay: 0.7 }}>
            Beauty Science
          </motion.p>
          <SplitHeading as="h1" className="hero__title" text={['Let Your Skin', 'Bloom Naturally']} mount delay={0.8} />
          <motion.a
            href="#shop"
            className="btn btn--white"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 1.35 }}
          >
            Shop The Collection <ArrowUpRight />
          </motion.a>
        </div>

        <motion.div className="hero__note" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease, delay: 1.5 }}>
          <h3><LogoMark size={15} /> Panthenol (Vitamin B5)</h3>
          <p>Soothes, hydrates, comforts, and strengthens skin resilience.</p>
        </motion.div>

        <motion.article
          className="hero__card glass"
          initial={{ opacity: 0, x: 40, filter: 'blur(10px)' }}
          animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
          transition={{ duration: 1.1, ease, delay: 1.6 }}
        >
          <div className="hero__card-thumb"><Bottle tone="lilac" alt="Oxmio Daily bottle" /></div>
          <div className="hero__card-body">
            <h4>Oxmio Daily</h4>
            <p>Daily beauty nutrition supports hydrated skin and lasting wellness.</p>
            <div className="hero__card-foot">
              <strong>$54.00</strong>
              <button className="round-btn" aria-label="Add Oxmio Daily to cart"><Plus /></button>
            </div>
          </div>
        </motion.article>
      </motion.div>
    </section>
  )
}
