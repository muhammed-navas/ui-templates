import { motion } from 'framer-motion'

export const ease = [0.22, 1, 0.36, 1]

/** Fade/rise/un-blur on scroll into view. */
export function Reveal({ children, delay = 0, y = 36, className = '', as = 'div', amount = 0.25, style }) {
  const Tag = motion[as]
  return (
    <Tag
      className={className}
      style={style}
      initial={{ opacity: 0, y, filter: 'blur(10px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount }}
      transition={{ duration: 1, ease, delay }}
    >
      {children}
    </Tag>
  )
}

/** Masked word-by-word heading reveal. Pass an array for explicit line breaks. */
export function SplitHeading({ text, as = 'h2', className = '', delay = 0, mount = false, stagger = 0.07 }) {
  const Tag = motion[as]
  const lines = Array.isArray(text) ? text : [text]
  let i = 0
  const animateProps = mount ? { animate: 'show' } : { whileInView: 'show', viewport: { once: true, amount: 0.5 } }
  return (
    <Tag className={className} initial="hidden" {...animateProps} aria-label={lines.join(' ')}>
      {lines.map((line, li) => (
        <span key={li} className="split-line" aria-hidden="true">
          {line.split(' ').map((w, wi) => {
            const d = delay + i++ * stagger
            return (
              <span key={wi} className="split-mask">
                <motion.span
                  className="split-word"
                  variants={{ hidden: { y: '110%', rotate: 3 }, show: { y: '0%', rotate: 0, transition: { duration: 1.05, ease, delay: d } } }}
                >
                  {w}
                </motion.span>
              </span>
            )
          })}
        </span>
      ))}
    </Tag>
  )
}

export const stagger = (step = 0.08, delay = 0) => ({
  hidden: {},
  show: { transition: { staggerChildren: step, delayChildren: delay } },
})

export const rise = {
  hidden: { opacity: 0, y: 40, filter: 'blur(8px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.95, ease } },
}
