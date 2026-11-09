import { Fragment, useEffect, useRef, useState } from 'react'

/** True once the element has scrolled into view (stays true). */
export function useInView(ref, { threshold = 0.15, margin = '0px 0px -8% 0px' } = {}) {
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || inView) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true)
          io.disconnect()
        }
      },
      { threshold, rootMargin: margin }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [ref, threshold, margin, inView])
  return inView
}

const through = (r, vh) => (vh - r.top) / (vh + r.height)

/**
 * Writes scroll progress (0 → 1) to the element as the CSS variable --p.
 * No React re-renders; CSS does the animating.
 */
export function useScrollProgress(ref, compute = through) {
  const fn = useRef(compute)
  fn.current = compute
  useEffect(() => {
    const el = ref.current
    if (!el) return
    let raf = 0
    const update = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      const p = Math.min(1, Math.max(0, fn.current(r, window.innerHeight)))
      el.style.setProperty('--p', p.toFixed(4))
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [ref])
}

/** Fades + lifts its children in when scrolled into view. */
export function Reveal({ as: Tag = 'div', delay = 0, y = 32, className = '', style, children, ...rest }) {
  const ref = useRef(null)
  const inView = useInView(ref)
  return (
    <Tag ref={ref} className={`reveal ${inView ? 'is-in' : ''} ${className}`} style={{ '--d': `${delay}s`, '--y': `${y}px`, ...style }} {...rest}>
      {children}
    </Tag>
  )
}

/** Heading whose words slide up out of a mask, one after another. */
export function SplitText({ as: Tag = 'h2', text, className = '', delay = 0, step = 0.045 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { threshold: 0.4 })
  const words = text.split(' ')
  return (
    <Tag ref={ref} className={`split ${inView ? 'is-in' : ''} ${className}`} aria-label={text}>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span className="split__w" aria-hidden="true">
            <span style={{ '--d': `${delay + i * step}s` }}>{w}</span>
          </span>
          {i < words.length - 1 && ' '}
        </Fragment>
      ))}
    </Tag>
  )
}
