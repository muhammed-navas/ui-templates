import { useState } from 'react'
import { FAQS } from '../data.js'
import SectionHead from './Section.jsx'
import { Plus } from './icons.jsx'
import { Reveal } from './motion.jsx'

export default function Faq() {
  const [open, setOpen] = useState(0)

  return (
    <section className="section" id="faq">
      <div className="container">
        <SectionHead tag="FAQ" title={['Frequently', 'Asked Questions']} />

        <div className="faq">
          {FAQS.map((f, i) => {
            const isOpen = open === i
            return (
              <Reveal key={f.q} delay={i * 0.05} y={16} className={`faq__item ${isOpen ? 'is-open' : ''}`}>
                <button
                  type="button"
                  className="faq__q"
                  aria-expanded={isOpen}
                  aria-controls={`faq-${i}`}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                >
                  {f.q}
                  <span className="faq__icon">
                    <Plus />
                  </span>
                </button>
                <div className="faq__a" id={`faq-${i}`} role="region">
                  <div>
                    <p>{f.a}</p>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
