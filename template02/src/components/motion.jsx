import { motion } from 'framer-motion'

export const ease = [0.22, 1, 0.36, 1]

/** Fade + rise into view once, as the element scrolls in. */
export function Reveal({ children, delay = 0, y = 36, as = 'div', className, style, ...rest }) {
  const M = motion[as]
  return (
    <M
      className={className}
      style={style}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -80px 0px' }}
      transition={{ duration: 0.9, ease, delay }}
      {...rest}
    >
      {children}
    </M>
  )
}

/** Image card that unveils with a soft clip + scale as it enters the viewport. */
export function PhotoReveal({ src, alt, className = '', delay = 0, children, style, eager = false }) {
  return (
    <motion.div
      className={`photo ${className}`}
      style={style}
      initial={{ clipPath: 'inset(12% 6% 0% 6% round 22px)', opacity: 0 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 0px)', opacity: 1 }}
      viewport={{ once: true, margin: '0px 0px -60px 0px' }}
      transition={{ duration: 1.2, ease, delay }}
    >
      <motion.img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        draggable="false"
        initial={{ scale: 1.18 }}
        whileInView={{ scale: 1.001 }}
        viewport={{ once: true }}
        transition={{ duration: 1.6, ease, delay }}
      />
      {children}
    </motion.div>
  )
}

/** Splits a heading into masked lines that slide up in sequence. */
export function MaskLines({ lines, delay = 0, className = '' }) {
  return lines.map((line, i) => (
    <span className={`line ${className}`} key={i}>
      <motion.span
        initial={{ y: '110%' }}
        animate={{ y: '0%' }}
        transition={{ duration: 1.1, ease, delay: delay + i * 0.12 }}
      >
        {line}
      </motion.span>
    </span>
  ))
}
