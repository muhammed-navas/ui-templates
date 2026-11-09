import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { LogoMark } from './Icons.jsx'
import { ease } from './Motion.jsx'

const words1 = ['Turn', 'Every', 'Sales']
const words2 = ['Into', 'Your', 'Next', 'Opportunity']

const word = {
  hidden: { opacity: 0, y: '0.5em', filter: 'blur(10px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 1, ease } },
}

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const hillY = useTransform(scrollYProgress, [0, 1], ['0%', '10%'])
  const hillS = useTransform(scrollYProgress, [0, 1], [1, 1.08])
  const textY = useTransform(scrollYProgress, [0, 1], [0, -70])
  const textO = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  return (
    <section className="hero-wrap" id="top" ref={ref}>
      <div className="hero">
        <div className="hero__sky--photo" />
        <motion.div
          className="hero__photo-wrap"
          initial={{ y: '8%', opacity: 0, scale: 1.06 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          transition={{ duration: 1.8, delay: 0.1, ease }}
        >
          <motion.img
            src="/images/hero-hill.jpg"
            alt=""
            className="hero__photo"
            style={{ y: hillY, scale: hillS }}
            fetchpriority="high"
          />
        </motion.div>
        <div className="hero__tint" />

        <motion.div className="hero__content" style={{ y: textY, opacity: textO }}>
          <motion.h1
            className="hero__title"
            initial="hidden"
            animate="show"
            variants={{ show: { transition: { staggerChildren: 0.08, delayChildren: 0.35 } } }}
          >
            <span className="hero__line">
              {words1.map((w) => (
                <motion.span key={w} variants={word} className="hero__word">
                  {w}
                </motion.span>
              ))}
              <motion.span
                className="hero__tile"
                variants={{
                  hidden: { opacity: 0, scale: 0.4, rotate: -25 },
                  show: { opacity: 1, scale: 1, rotate: 0, transition: { type: 'spring', stiffness: 260, damping: 16 } },
                }}
              >
                <LogoMark size={40} white />
              </motion.span>
              <motion.span variants={word} className="hero__word">
                Conversation
              </motion.span>
            </span>
            <span className="hero__line">
              {words2.map((w) => (
                <motion.span key={w} variants={word} className="hero__word">
                  {w}
                </motion.span>
              ))}
            </span>
          </motion.h1>

          <motion.p className="hero__sub" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 1.05, ease }}>
            Keep leads, conversations, deals, and customer insights in one intelligent workspace built to help your sales team close more.
          </motion.p>

          <motion.div className="hero__ctas" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 1.2, ease }}>
            <a href="#pricing" className="btn btn--blue">
              Get Started
            </a>
            <a href="#contact" className="btn btn--glass">
              Book a Demo
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
