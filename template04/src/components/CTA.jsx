import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Reveal, Eyebrow } from './Motion.jsx'
import { Arrow } from './Icons.jsx'


export default function CTA() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const hillY = useTransform(scrollYProgress, [0, 1], ['6%', '-2%'])
  const photoS = useTransform(scrollYProgress, [0, 1], [1.12, 1])

  return (
    <section className="section cta-wrap" id="contact" ref={ref}>
      <div className="container">
        <Reveal className="cta" y={60}>
          <div className="cta__sky" />
          <motion.img src="/images/cta-valley.jpg" alt="" loading="lazy" className="cta__photo" style={{ y: hillY, scale: photoS }} />
          <div className="cta__content">
            <Eyebrow light>Ready to sell smarter?</Eyebrow>
            <h2 className="h2 h2--white">
              Give Your Sales Team
              <br />
              The Tools to Close More Deals
            </h2>
            <p>
              Bring your leads, pipeline, conversations, and insights together in one powerful CRM
              <br className="br-desk" /> built to help your team move faster and sell with confidence.
            </p>
            <div className="hero__ctas">
              <a href="#pricing" className="btn btn--blue btn--icon">
                <span className="btn__ic">
                  <Arrow />
                </span>
                Get Started
              </a>
              <a href="#contact" className="btn btn--glass">
                Book a Demo
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
