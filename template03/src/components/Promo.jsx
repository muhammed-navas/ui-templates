import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, Heart } from './Icons.jsx'
import { SplitHeading, Reveal, ease } from './motion.jsx'
import Bottle from './Bottle.jsx'
import { products, img } from '../data.js'

export default function Promo() {
  const [i, setI] = useState(2)
  const [liked, setLiked] = useState(false)

  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % products.length), 4800)
    return () => clearInterval(t)
  }, [i])

  const p = products[i]

  return (
    <section className="promo">
      <div className="container promo__grid">
        <div className="promo__left">
          <SplitHeading className="h2 promo__title" text={['Beauty That Goes', 'Deeper']} />
          <Reveal delay={0.15} className="promo__card">
            <button className={`heart-btn ${liked ? 'is-on' : ''}`} aria-label="Save to wishlist" onClick={() => setLiked((v) => !v)}>
              <Heart fill={liked ? 'currentColor' : 'none'} />
            </button>
            <div className="promo__stage">
              <AnimatePresence mode="wait">
                <motion.div
                  key={p.id}
                  className="promo__bottle"
                  initial={{ opacity: 0, y: 30, rotate: 6, filter: 'blur(8px)' }}
                  animate={{ opacity: 1, y: 0, rotate: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -24, rotate: -6, filter: 'blur(8px)' }}
                  transition={{ duration: 0.7, ease }}
                >
                  <Bottle tone={p.tone} alt={`${p.name} bottle`} />
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="promo__info">
              <AnimatePresence mode="wait">
                <motion.div key={p.id} className="promo__row" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.45, ease }}>
                  <h3>{p.name}</h3>
                  <span className="product__price">${p.price}</span>
                </motion.div>
              </AnimatePresence>
              <a href="#" className="shop-now">
                Shop Now <span className="chip-ico"><ArrowUpRight /></span>
              </a>
            </div>
          </Reveal>
          <div className="dots" role="tablist" aria-label="Featured products">
            {products.map((x, k) => (
              <button key={x.id} role="tab" aria-selected={k === i} aria-label={x.name} className={`dot ${k === i ? 'is-active' : ''}`} onClick={() => setI(k)} />
            ))}
          </div>
        </div>

        <Reveal className="promo__media" y={60}>
          <img src={img('promo')} alt="Smiling woman in warm sunlight" loading="lazy" />
        </Reveal>
      </div>
    </section>
  )
}
