import { motion } from 'framer-motion'
import { Reveal, Eyebrow, stagger, item } from './Motion.jsx'
import { Check, LogoMark } from './Icons.jsx'

const plans = [
  {
    name: 'Starter',
    price: '$4.99',
    per: '/month',
    cta: 'Get Started',
    features: ['Manage up to 500 contacts', 'Visual sales pipeline', 'Email & calendar integration', 'Basic sales analytics', 'Task & activity management', 'Team collaboration'],
  },
  {
    name: 'Growth',
    price: '$14.99',
    per: '/month',
    cta: 'Get Started',
    popular: true,
    features: ['Unlimited contacts', 'Advanced sales pipeline', 'AI sales insights', 'Workflow automation', 'Advanced analytics', 'Team performance reports'],
  },
  {
    name: 'Scale',
    price: 'Custom',
    cta: 'Contact Sales',
    features: ['Unlimited contacts & deals', 'Custom sales workflows', 'Advanced AI insights', 'Custom automation rules', 'Revenue forecasting', 'Priority support'],
  },
]

export default function Pricing() {
  return (
    <section className="section pricing" id="pricing">
      <div className="container">
        <div className="center-head">
          <Reveal>
            <Eyebrow>Flexible pricing</Eyebrow>
          </Reveal>
          <Reveal as="h2" delay={0.05} className="h2">
            Choose The Intelligence
            <br />
            That Fits Your Workflow
          </Reveal>
          <Reveal as="p" delay={0.1} className="muted">
            Start with the essentials and scale your AI capabilities as your
            <br className="br-desk" /> team, data, and workflows grow.
          </Reveal>
        </div>

        <motion.div className="plans" variants={stagger(0.12)} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-10% 0px' }}>
          {plans.map((p) => (
            <motion.article
              variants={item}
              key={p.name}
              className={`plan ${p.popular ? 'plan--pop' : ''}`}
            >
              {p.popular && (
                <>
                  <div className="plan__sky" />
                  <img src="/images/hero-hill.jpg" alt="" loading="lazy" className="plan__photo" />
                </>
              )}
              <div className="plan__top">
                <div className="plan__name">
                  {p.name}
                  {p.popular && <span className="plan__badge">Popular</span>}
                </div>
                <div className="plan__price">
                  <b>{p.price}</b>
                  {p.per && <span>{p.per}</span>}
                </div>
                <a href="#contact" className={`btn plan__btn ${p.popular ? 'btn--blue' : 'btn--outline'}`}>
                  {p.cta}
                </a>
              </div>
              <div className="plan__divider">
                <span className="plan__mark">
                  <LogoMark size={16} white={p.popular} />
                </span>
              </div>
              <ul className="plan__list">
                {p.features.map((f) => (
                  <li key={f}>
                    <Check />
                    {f}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
