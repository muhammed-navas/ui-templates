import { useEffect, useRef, useState } from 'react'
import { motion, animate, useMotionValue } from 'framer-motion'
import SectionHead from './SectionHead.jsx'
import { ArrowLeft, ArrowRight } from './icons.jsx'
import { Reveal, ease } from './motion.jsx'
import { arrivals } from '../data.js'

function Product({ p, i }) {
  const [active, setActive] = useState(0)
  return (
    <Reveal className="product" delay={0.08 * Math.min(i, 4)}>
      <div className="photo hover-zoom" style={{ borderRadius: 14 }}>
        <img src={p.img} alt={p.name} loading="lazy" draggable="false" />
      </div>
      <div className="product-body">
        <h4>{p.name}</h4>
        <p className="variant">{p.variants[active].label}</p>
        <div className="product-row">
          <div className="swatches">
            {p.variants.map((v, k) => (
              <button
                key={v.label}
                className={`swatch ${k === active ? 'active' : ''}`}
                style={{ background: v.color, boxShadow: 'inset 0 0 0 1px rgba(0,0,0,.08)' }}
                aria-label={v.label}
                onClick={() => setActive(k)}
              />
            ))}
          </div>
          <div className="price">
            <strong>${p.price.toFixed(2)}</strong>
            <s>${p.was.toFixed(2)}</s>
          </div>
        </div>
      </div>
    </Reveal>
  )
}

export default function NewArrivals() {
  const viewport = useRef(null)
  const track = useRef(null)
  const x = useMotionValue(0)
  const [bounds, setBounds] = useState({ left: 0, right: 0 })
  const [pos, setPos] = useState({ atStart: true, atEnd: false })

  useEffect(() => {
    const measure = () => {
      const max = Math.max(0, track.current.scrollWidth - viewport.current.offsetWidth)
      setBounds({ left: -max, right: 0 })
      if (x.get() < -max) x.set(-max)
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [x])

  useEffect(
    () =>
      x.on('change', (v) => {
        setPos({ atStart: v > -4, atEnd: v < bounds.left + 4 })
      }),
    [x, bounds.left],
  )

  const step = (dir) => {
    const card = track.current.firstElementChild
    const amount = card ? card.offsetWidth + 14 : 300
    const target = Math.min(0, Math.max(bounds.left, x.get() - dir * amount))
    animate(x, target, { duration: 0.9, ease })
  }

  return (
    <section className="section arrivals">
      <div className="container">
        <SectionHead>
          New <span className="accent">Arrivals</span>
        </SectionHead>

        <div ref={viewport}>
          <motion.div
            ref={track}
            className="carousel-track"
            style={{ x }}
            drag="x"
            dragConstraints={bounds}
            dragElastic={0.08}
            dragTransition={{ power: 0.25, timeConstant: 260 }}
          >
            {arrivals.map((p, i) => (
              <Product key={p.name} p={p} i={i} />
            ))}
          </motion.div>
        </div>

        <div className="carousel-nav">
          <button className="nav-arrow" onClick={() => step(-1)} disabled={pos.atStart} aria-label="Previous">
            <ArrowLeft />
          </button>
          <button className="nav-arrow solid" onClick={() => step(1)} disabled={pos.atEnd} aria-label="Next">
            <ArrowRight />
          </button>
        </div>
      </div>
    </section>
  )
}
