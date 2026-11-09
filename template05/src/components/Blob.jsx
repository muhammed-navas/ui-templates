import { useEffect, useRef, useState } from 'react'

const INK = '#2B2340'

function useLook(enabled, ref) {
  const [look, setLook] = useState({ x: 0, y: 0 })
  useEffect(() => {
    if (!enabled) return
    let raf = 0
    const onMove = (e) => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const el = ref.current
        if (!el) return
        const r = el.getBoundingClientRect()
        const dx = e.clientX - (r.left + r.width / 2)
        const dy = e.clientY - (r.top + r.height / 2)
        const d = Math.hypot(dx, dy) || 1
        const k = Math.min(1, d / 300)
        setLook({ x: (dx / d) * 3 * k, y: (dy / d) * 3 * k })
      })
    }
    window.addEventListener('pointermove', onMove)
    return () => {
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [enabled, ref])
  return look
}

function Eye({ cx, cy, look, r = 8.5 }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="#fff" />
      <g className="blob__pupil" style={{ transform: `translate(${look.x}px, ${look.y}px)` }}>
        <circle cx={cx - 1.5} cy={cy - 0.5} r={r * 0.52} fill={INK} />
      </g>
    </g>
  )
}

const faces = {
  sleepy: () => (
    <g fill="none" stroke={INK} strokeWidth="2.6" strokeLinecap="round">
      <path d="M29 42 q7.5 7.5 15 0" />
      <path d="M56 40 q7.5 7.5 15 0" />
      <path d="M45 52 q4.5 4.5 9 0" />
    </g>
  ),
  curious: (look) => (
    <g>
      <g className="blob__eyes">
        <Eye cx={42} cy={41} look={look} />
        <Eye cx={60} cy={42} look={look} />
      </g>
      <path d="M46 56 q5 4.5 10 0" fill="none" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
    </g>
  ),
  wink: (look) => (
    <g>
      <Eye cx={39} cy={48} look={look} r={9} />
      <path d="M68 41 l-12 5.5 l12 4.5" fill="none" stroke={INK} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M50 66 q3 10 8 6 q3 -3 0 -8 z" fill="#E0566A" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <path d="M52.5 67 l1.5 5" stroke="#B83A4F" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M41 62 q10 7 22 -3" fill="none" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
    </g>
  ),
  surprised: (look) => (
    <g>
      <path d="M34 32 q6 -4.5 12 0" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M56 33 q6 -4 12 1" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <g className="blob__eyes">
        <Eye cx={41} cy={45} look={look} />
        <Eye cx={61} cy={46} look={look} />
      </g>
      <ellipse cx="51" cy="63" rx="3.4" ry="4.4" fill="none" stroke={INK} strokeWidth="2.4" />
    </g>
  ),
}

/**
 * Soft, glowing blob character.
 * color: purple | mint | coral | yellow
 * face: sleepy | curious | wink | surprised
 */
export default function Blob({ color = 'purple', face = 'curious', size = 200, track = false, float = false, delay = 0, className = '' }) {
  const ref = useRef(null)
  const look = useLook(track, ref)
  const Face = faces[face] || faces.curious
  return (
    <div
      ref={ref}
      className={`blob blob--${color} ${float ? 'blob--float' : ''} ${className}`}
      style={{ '--size': `${size}px`, animationDelay: `${delay}s` }}
      aria-hidden="true"
    >
      <span className="blob__glow" />
      <span className="blob__body" />
      <svg className="blob__face" viewBox="0 0 100 100">{Face(look)}</svg>
    </div>
  )
}
