import { motion, useInView, animate } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

export const ease = [0.22, 1, 0.36, 1]

/**
 * Letter-by-letter animated text. Each line is passed as an array item
 * (or a single string). Characters rise, un-blur and fade in with a stagger.
 */
export function SplitText({
  text,
  as: Tag = 'span',
  className = '',
  style,
  delay = 0,
  stagger = 0.022,
  duration = 0.9,
  once = true,
  trigger = 'view', // 'view' | 'mount'
}) {
  const ref = useRef(null)
  const inView = useInView(ref, { once, margin: '0px 0px -12% 0px' })
  const show = trigger === 'mount' ? true : inView
  const lines = Array.isArray(text) ? text : [text]
  let index = 0

  return (
    <Tag ref={ref} className={className} style={style} aria-label={lines.join(' ')}>
      {lines.map((line, li) => (
        <span key={li} aria-hidden="true" style={{ display: 'block' }}>
          {line.split(' ').map((word, wi, arr) => (
            <span key={wi} className="split-word">
              {Array.from(word).map((ch) => {
                const i = index++
                return (
                  <motion.span
                    key={i}
                    className="split-char"
                    initial={{ y: '0.55em', opacity: 0, filter: 'blur(8px)', rotate: 4 }}
                    animate={show ? { y: 0, opacity: 1, filter: 'blur(0px)', rotate: 0 } : {}}
                    transition={{ duration, ease, delay: delay + i * stagger }}
                  >
                    {ch}
                  </motion.span>
                )
              })}
              {wi < arr.length - 1 && ' '}
            </span>
          ))}
        </span>
      ))}
    </Tag>
  )
}

/** Word-by-word fade for paragraph copy. */
export function WordReveal({ children, className = '', delay = 0, as: Tag = 'p' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })
  const words = String(children).split(' ')
  return (
    <Tag ref={ref} className={className}>
      {words.map((w, i) => (
        <motion.span
          key={i}
          style={{ display: 'inline-block', marginRight: '0.26em' }}
          initial={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
          animate={inView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
          transition={{ duration: 0.7, ease, delay: delay + i * 0.018 }}
        >
          {w}
        </motion.span>
      ))}
    </Tag>
  )
}

/** Generic fade-up on scroll. */
export function Reveal({ children, delay = 0, y = 40, className = '', as = 'div', scale = 1, ...rest }) {
  const M = motion[as]
  return (
    <M
      className={className}
      initial={{ opacity: 0, y, scale }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 1, ease, delay }}
      {...rest}
    >
      {children}
    </M>
  )
}

/** Number counter that animates when visible. Supports prefix/suffix/decimals. */
export function Counter({ to, from = 0, decimals = 0, prefix = '', suffix = '', duration = 2 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [val, setVal] = useState(from)
  useEffect(() => {
    if (!inView) return
    const controls = animate(from, to, {
      duration,
      ease,
      onUpdate: (v) => setVal(v),
    })
    return () => controls.stop()
  }, [inView, from, to, duration])
  return (
    <span ref={ref}>
      {prefix}
      {val.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}
      {suffix}
    </span>
  )
}
