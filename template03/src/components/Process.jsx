import { motion } from 'framer-motion'
import { SplitHeading, Reveal, stagger, rise, ease } from './motion.jsx'
import { steps } from '../data.js'

const SMALL = [
  { x: 0, w: 25, h: 64 },
  { x: 28, w: 44, h: 100 },
  { x: 75, w: 25, h: 64 },
]
const LARGE = [
  { x: 0, w: 9.2, h: 38 },
  { x: 11.4, w: 18.4, h: 76 },
  { x: 31.8, w: 36.4, h: 100 },
  { x: 70.4, w: 18.4, h: 76 },
  { x: 90.8, w: 9.2, h: 38 },
]

/** One portrait sliced into rounded vertical pills. */
function FaceStrips({ image, pos, large }) {
  const strips = large ? LARGE : SMALL
  return (
    <motion.div className={`strips ${large ? 'strips--lg' : ''}`} variants={stagger(0.08, 0.2)}>
      {strips.map((s, k) => (
        <motion.span
          key={k}
          className="strip"
          style={{ left: `${s.x}%`, width: `${s.w}%`, top: `${(100 - s.h) / 2}%`, height: `${s.h}%` }}
          variants={{ hidden: { scaleY: 0.2, opacity: 0 }, show: { scaleY: 1, opacity: 1, transition: { duration: 1.1, ease } } }}
        >
          <img
            src={image}
            alt=""
            loading="lazy"
            style={{
              width: `${(100 / s.w) * 100}%`,
              height: `${(100 / s.h) * 100}%`,
              left: `${(-s.x / s.w) * 100}%`,
              top: `${(-(100 - s.h) / 2 / s.h) * 100}%`,
              objectPosition: pos,
            }}
          />
        </motion.span>
      ))}
    </motion.div>
  )
}

export default function Process() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-head section-head--center">
          <Reveal as="p" className="eyebrow">The Process</Reveal>
          <SplitHeading className="h2" text="How It Works" />
        </div>
        <motion.div className="steps" variants={stagger(0.14)} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.25 }}>
          {steps.map((s, k) => {
            const large = k === 1
            return (
              <motion.article key={s.n} className={`step ${large ? 'step--lg' : ''}`} variants={rise}>
                <div className="step__top">
                  <span className="step__n">({s.n})</span>
                  {large && <h3>{s.title}</h3>}
                </div>
                <FaceStrips image={s.image} pos={s.pos} large={large} />
                {large ? <p className="step__text">{s.text}</p> : <h3>{s.title}</h3>}
              </motion.article>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
