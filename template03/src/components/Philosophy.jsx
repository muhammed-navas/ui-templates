import { useState } from 'react'
import { motion } from 'framer-motion'
import { Reveal, stagger, rise, ease } from './motion.jsx'
import { img } from '../data.js'

const line = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round', strokeLinejoin: 'round' }
const Ico = {
  drop: () => (<svg width="26" height="26" viewBox="0 0 24 24" {...line}><path d="M12 3.2c3.4 4.2 6 7.6 6 10.8a6 6 0 0 1-12 0c0-3.2 2.6-6.6 6-10.8z" /></svg>),
  layers: () => (<svg width="26" height="26" viewBox="0 0 24 24" {...line}><path d="M12 3.5 20.5 8 12 12.5 3.5 8 12 3.5z" /><path d="M3.5 12 12 16.5 20.5 12" /><path d="M3.5 16 12 20.5 20.5 16" /></svg>),
  sparkle: () => (<svg width="26" height="26" viewBox="0 0 24 24" {...line}><path d="M12 3c.6 4.6 2.4 6.9 7 8-4.6 1.1-6.4 3.4-7 8-.6-4.6-2.4-6.9-7-8 4.6-1.1 6.4-3.4 7-8z" /></svg>),
  hourglass: () => (<svg width="26" height="26" viewBox="0 0 24 24" {...line}><path d="M6 3.5h12M6 20.5h12" /><path d="M7.5 3.5c0 4 4.5 5.5 4.5 8.5s-4.5 4.5-4.5 8.5M16.5 3.5c0 4-4.5 5.5-4.5 8.5s4.5 4.5 4.5 8.5" /><path d="M9 18.6c1-1.2 2-1.8 3-1.8s2 .6 3 1.8" fill="currentColor" fillOpacity=".25" /></svg>),
  leaf: () => (<svg width="26" height="26" viewBox="0 0 24 24" {...line}><path d="M19.5 4.5C10 4.5 4.5 9 4.5 15.5c0 1.6.4 2.8 1 4 6.5 0 14-3.5 14-15z" /><path d="M5.5 19.5C8 15 11.5 11.5 15.5 9" /></svg>),
  arrow: () => (<svg width="15" height="15" viewBox="0 0 24 24" {...line} strokeWidth="1.8"><path d="M4 12h15M13 6l6 6-6 6" /></svg>),
  star: () => (<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4-4.7-4.4 6.4-.8z" /></svg>),
}

const cards = [
  { label: 'Hydrate & Nourish', sub: 'Moisture your skin can feel', image: img('philo-hydrate'), pos: '50% 30%' },
  { label: 'A Simple Daily Ritual', sub: 'Gentle care, every morning', image: img('philo-ritual'), pos: '50% 22%' },
  { label: 'Support Your Skin Barrier', sub: 'Resilience from within', image: img('philo-barrier'), pos: '50% 40%' },
  { label: 'Thoughtfully Formulated', sub: 'Clean, considered ingredients', image: img('philo-formula'), pos: '50% 50%' },
]

const features = [
  { icon: 'drop', title: 'Daily Hydration', text: 'Essential moisture to keep your skin soft, smooth and healthy.' },
  { icon: 'layers', title: 'Skin Barrier Care', text: "Strengthen and protect your skin's natural barrier for lasting resilience." },
  { icon: 'sparkle', title: 'Brightening Solutions', text: 'Target dullness and reveal a clearer, more radiant complexion.' },
  { icon: 'hourglass', title: 'Anti-Aging Essentials', text: "Support skin's firmness and elasticity with age-defying care." },
  { icon: 'leaf', title: 'Personalized Skincare', text: 'Curated solutions tailored to your unique skin needs and goals.' },
]

export default function Philosophy() {
  const [active, setActive] = useState(0)
  return (
    <section className="philo philo--page" id="philosophy">
      <div className="philo__panel">
        <div className="philo__intro">
          <Reveal as="p" className="philo__eyebrow">Thoughtful Skincare, Every Day</Reveal>
          <Reveal as="h2" className="philo__title" delay={0.08}>
            Healthy Skin.<br />A More Natural Glow.
          </Reveal>
          <Reveal as="p" className="philo__lead" delay={0.16}>
            Discover thoughtfully formulated skincare designed to nourish, hydrate and support your skin through every stage of life.
          </Reveal>
          <Reveal className="philo__ctas" delay={0.24}>
            <a href="/#shop" className="pbtn pbtn--solid">Explore Skincare</a>
            <a href="#approach" className="pbtn pbtn--soft">Discover Our Philosophy</a>
          </Reveal>
          <Reveal className="philo__proof" delay={0.32}>
            <span className="philo__avatars">
              {[1, 2, 3].map((n) => <img key={n} src={img(`avatar-${n}`)} alt="" />)}
            </span>
            <span className="philo__stars" aria-label="Rated 4.9 out of 5">
              {Array.from({ length: 5 }).map((_, k) => <Ico.star key={k} />)}
              <b>4.9</b>
            </span>
            <span className="philo__sep" />
            <span>12,000+ Happy Customers</span>
          </Reveal>
        </div>

        <motion.div className="philo__cards" variants={stagger(0.1)} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
          {cards.map((c, k) => (
            <motion.figure
              key={c.label}
              className={`philo__card ${k === active ? 'is-active' : ''}`}
              variants={rise}
              tabIndex={0}
              onMouseEnter={() => setActive(k)}
              onFocus={() => setActive(k)}
              onClick={() => setActive(k)}
              aria-expanded={k === active}
            >
              <img src={c.image} alt={c.label} loading="lazy" style={{ objectPosition: c.pos }} />
              <figcaption>
                <span className="philo__card-title">{c.label}</span>
                <span className="philo__card-sub">{c.sub}</span>
              </figcaption>
            </motion.figure>
          ))}
        </motion.div>

        <div className="philo__approach" id="approach">
          <div>
            <Reveal as="p" className="philo__eyebrow">Our Approach</Reveal>
            <Reveal as="h2" className="philo__h2" delay={0.08}>Everything Your Skin Needs, Thoughtfully Considered.</Reveal>
          </div>
          <span className="philo__rule" />
          <Reveal as="p" className="philo__aside" delay={0.16}>
            From everyday hydration to targeted skincare solutions, discover carefully selected essentials designed to support healthy, balanced and naturally radiant skin.
          </Reveal>
        </div>

        <motion.div className="philo__grid" variants={stagger(0.08)} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.15 }}>
          {features.map((f) => {
            const I = Ico[f.icon]
            return (
              <motion.article key={f.title} className="feat" variants={rise}>
                <span className="feat__ico"><I /></span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
                <a href="#" className="feat__link">Learn More <Ico.arrow /></a>
              </motion.article>
            )
          })}
          <motion.article className="feat feat--cta" variants={rise}>
            <img src={img('philo-cream')} alt="" loading="lazy" className="feat__cream" />
            <h3>Your Skin<br />Deserves Better.</h3>
            <a href="/#shop" className="feat__pill">Explore Our Collection <Ico.arrow /></a>
          </motion.article>
        </motion.div>
      </div>
    </section>
  )
}
