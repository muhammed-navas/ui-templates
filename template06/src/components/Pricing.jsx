import { useState } from 'react'
import { PLANS } from '../data.js'
import SectionHead from './Section.jsx'
import { Arrow, Check } from './icons.jsx'
import { Reveal } from './motion.jsx'

export default function Pricing() {
  const [annual, setAnnual] = useState(false)

  return (
    <section className="pricing" id="pricing">
      <div className="pricing__knit pricing__knit--l" aria-hidden="true" />
      <div className="pricing__knit pricing__knit--r" aria-hidden="true" />

      <div className="container">
        <SectionHead
          dark
          tagDark
          tag="Memberships"
          title={['Flexible plans for', 'every kind of flyer']}
          sub={
            <>
              Save on every booking, unlock airport lounges,
              <br /> and travel with more comfort on every trip
            </>
          }
        />

        <Reveal className="toggle" delay={0.3} y={12}>
          <button type="button" className={!annual ? 'is-on' : ''} onClick={() => setAnnual(false)}>
            Monthly
          </button>
          <button
            type="button"
            className={`toggle__switch ${annual ? 'is-annual' : ''}`}
            role="switch"
            aria-checked={annual}
            aria-label="Bill annually"
            onClick={() => setAnnual((a) => !a)}
          >
            <i />
          </button>
          <button type="button" className={annual ? 'is-on' : ''} onClick={() => setAnnual(true)}>
            Annual
          </button>
        </Reveal>

        <div className="plans">
          {PLANS.map((p, i) => (
            <Reveal key={p.name} className={`plan ${p.featured ? 'plan--pro' : ''}`} delay={i * 0.1} y={48}>
              <div className="plan__head">
                <h3>{p.name}</h3>
                <p>{p.desc}</p>
                <div className="plan__price">
                  <span className="plan__num" key={annual ? 'a' : 'm'}>
                    ${annual ? p.annual : p.monthly}/
                  </span>
                  <small>month</small>
                </div>
              </div>
              <ul className="plan__list">
                {p.features.map((f) => (
                  <li key={f}>
                    <Check size={13} w={1.8} /> {f}
                  </li>
                ))}
              </ul>
              <a href="#contact" className="btn btn--dark btn--block">
                <Arrow /> Get Started
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
