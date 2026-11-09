import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { ease } from './motion'

/** Smooth line/area chart that draws itself when it scrolls into view. */
export function LineChart({
  points = [8, 22, 48, 74, 56, 30, 52, 78, 70, 46, 80, 92],
  labels = [],
  height = 260,
  yTicks = [0, 20, 40, 60, 80, 100],
  tooltip = { index: 7, title: 'Energy Usage (kWh)', value: '1,280 kWh' },
  color = '#5b82b4',
}) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -15% 0px' })
  const W = 600
  const H = height
  const padL = 34
  const padB = labels.length ? 28 : 8
  const max = 100
  const xs = points.map((_, i) => padL + (i / (points.length - 1)) * (W - padL - 10))
  const ys = points.map((p) => 8 + (1 - p / max) * (H - padB - 16))

  // Catmull-Rom → bezier for a soft curve
  let d = `M${xs[0]},${ys[0]}`
  for (let i = 0; i < xs.length - 1; i++) {
    const x0 = xs[i - 1] ?? xs[i]
    const y0 = ys[i - 1] ?? ys[i]
    const x3 = xs[i + 2] ?? xs[i + 1]
    const y3 = ys[i + 2] ?? ys[i + 1]
    const c1x = xs[i] + (xs[i + 1] - x0) / 6
    const c1y = ys[i] + (ys[i + 1] - y0) / 6
    const c2x = xs[i + 1] - (x3 - xs[i]) / 6
    const c2y = ys[i + 1] - (y3 - ys[i]) / 6
    d += ` C${c1x},${c1y} ${c2x},${c2y} ${xs[i + 1]},${ys[i + 1]}`
  }
  const area = `${d} L${xs[xs.length - 1]},${H - padB} L${xs[0]},${H - padB} Z`
  const tx = xs[tooltip?.index ?? 0]
  const ty = ys[tooltip?.index ?? 0]

  return (
    <div ref={ref} style={{ position: 'relative', width: '100%' }}>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ display: 'block', overflow: 'visible' }}>
        <defs>
          <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.22" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        {yTicks.map((t) => {
          const y = 8 + (1 - t / max) * (H - padB - 16)
          return (
            <g key={t}>
              <line x1={padL} x2={W} y1={y} y2={y} stroke="#eef2f7" />
              <text x={0} y={y + 4} fontSize="11" fill="#9aa7b8">
                {t}
              </text>
            </g>
          )
        })}
        {labels.map((l, i) => (
          <text key={l} x={padL + (i / (labels.length - 1)) * (W - padL - 10)} y={H - 6} fontSize="11" fill="#9aa7b8" textAnchor="middle">
            {l}
          </text>
        ))}
        <motion.path
          d={area}
          fill="url(#areaGrad)"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 1.2, delay: 1, ease }}
        />
        <motion.path
          d={d}
          fill="none"
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={inView ? { pathLength: 1 } : {}}
          transition={{ duration: 2, ease }}
        />
        {tooltip && (
          <motion.g initial={{ opacity: 0, scale: 0 }} animate={inView ? { opacity: 1, scale: 1 } : {}} transition={{ delay: 1.6, duration: 0.6, ease }} style={{ transformOrigin: `${tx}px ${ty}px` }}>
            <line x1={tx} x2={tx} y1={ty} y2={H - padB} stroke={color} strokeDasharray="3 4" opacity="0.5" />
            <circle cx={tx} cy={ty} r="5" fill="#fff" stroke={color} strokeWidth="2" />
          </motion.g>
        )}
      </svg>
      {tooltip && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.8, duration: 0.7, ease }}
          style={{
            position: 'absolute',
            left: `${(tx / W) * 100}%`,
            top: `${(ty / H) * 100}%`,
            transform: 'translate(-50%, calc(-100% - 16px))',
            background: '#fff',
            border: '1px solid #e4ebf3',
            borderRadius: 10,
            padding: '8px 12px',
            fontSize: 11,
            color: '#5b6a80',
            boxShadow: '0 10px 24px -12px rgba(20,35,58,.3)',
            whiteSpace: 'nowrap',
          }}
        >
          {tooltip.title}
          <div style={{ color: '#1b2a42', fontWeight: 600, fontSize: 13, marginTop: 4 }}>
            <span style={{ color, marginRight: 6 }}>●</span>
            {tooltip.value}
          </div>
        </motion.div>
      )}
    </div>
  )
}

/** Half-donut gauge with an animated arc. */
export function Gauge({ value = 62, size = 220, label, sub, color = '#5b82b4', hatch = true }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const r = 80
  const c = Math.PI * r
  return (
    <div ref={ref} style={{ position: 'relative', width: size, maxWidth: '100%', margin: '0 auto' }}>
      <svg viewBox="0 0 200 120" width="100%">
        <defs>
          <pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="6" stroke="#c9d4e2" strokeWidth="2" />
          </pattern>
          <linearGradient id="gaugeGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor={color} />
            <stop offset="100%" stopColor="#a9c1e0" />
          </linearGradient>
        </defs>
        <path d="M20 110 A80 80 0 0 1 180 110" fill="none" stroke={hatch ? 'url(#hatch)' : '#e8eef6'} strokeWidth="26" />
        <motion.path
          d="M20 110 A80 80 0 0 1 180 110"
          fill="none"
          stroke="url(#gaugeGrad)"
          strokeWidth="26"
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          animate={inView ? { strokeDashoffset: c * (1 - value / 100) } : {}}
          transition={{ duration: 1.8, ease, delay: 0.3 }}
        />
      </svg>
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 4, textAlign: 'center' }}>
        <div style={{ fontSize: size * 0.17, fontWeight: 500, letterSpacing: '-0.05em', color: '#8d99ab', lineHeight: 1 }}>{label ?? `${value}%`}</div>
        {sub && <div style={{ fontSize: 11, color: '#9aa7b8', marginTop: 4 }}>{sub}</div>}
      </div>
    </div>
  )
}
