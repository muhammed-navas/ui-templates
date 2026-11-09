import { motion } from 'framer-motion'
import { useId } from 'react'

/** Soft, fluffy cloud built from blurred ellipses. */
export function Cloud({ width = 420, style, drift = 30, duration = 40, delay = 0, opacity = 0.9 }) {
  const id = useId().replace(/:/g, '')
  return (
    <motion.svg
      className="cloud"
      width={width}
      viewBox="0 0 400 200"
      style={{ ...style, opacity }}
      animate={{ x: [0, drift, 0] }}
      transition={{ duration, repeat: Infinity, ease: 'easeInOut', delay }}
      aria-hidden="true"
    >
      <defs>
        <filter id={`cb${id}`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
        <radialGradient id={`cg${id}`} cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
          <stop offset="70%" stopColor="#f1f6fc" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#dfe9f6" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g filter={`url(#cb${id})`} fill={`url(#cg${id})`}>
        <ellipse cx="200" cy="120" rx="150" ry="48" />
        <ellipse cx="140" cy="95" rx="70" ry="52" />
        <ellipse cx="215" cy="78" rx="80" ry="62" />
        <ellipse cx="285" cy="102" rx="62" ry="44" />
        <ellipse cx="95" cy="125" rx="55" ry="30" />
        <ellipse cx="320" cy="128" rx="55" ry="28" />
      </g>
    </motion.svg>
  )
}

/** Illustrated daisy with soft petals, a sunlit core and an optional stem. */
export function Daisy({ size = 220, stem = 0, style, className = 'daisy', sway = 4, duration = 6, delay = 0, petals = 22, blur = 0 }) {
  const id = useId().replace(/:/g, '')
  const r = 100
  return (
    <motion.svg
      className={className}
      width={size}
      height={size + stem}
      viewBox={`0 0 ${r * 2} ${r * 2 + stem * (200 / size)}`}
      style={{ transformOrigin: '50% 100%', filter: blur ? `blur(${blur}px)` : undefined, ...style }}
      animate={{ rotate: [-sway, sway, -sway] }}
      transition={{ duration, repeat: Infinity, ease: 'easeInOut', delay }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`p${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="75%" stopColor="#f4f2ec" />
          <stop offset="100%" stopColor="#d9d6cc" />
        </linearGradient>
        <radialGradient id={`c${id}`} cx="45%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#ffe68a" />
          <stop offset="55%" stopColor="#f2bf3c" />
          <stop offset="100%" stopColor="#c98a1c" />
        </radialGradient>
        <linearGradient id={`s${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#5e7d3f" />
          <stop offset="100%" stopColor="#89a75c" />
        </linearGradient>
      </defs>
      {stem > 0 && (
        <path
          d={`M100 100 C 96 ${100 + stem * 0.4}, 106 ${100 + stem * 0.7}, 100 ${100 + stem * (200 / size)}`}
          stroke={`url(#s${id})`}
          strokeWidth="5"
          fill="none"
          strokeLinecap="round"
        />
      )}
      <g>
        {Array.from({ length: petals }).map((_, i) => {
          const a = (360 / petals) * i
          const len = 70 + ((i * 37) % 9)
          return (
            <ellipse
              key={i}
              cx="100"
              cy={100 - len / 2 - 8}
              rx="9.5"
              ry={len / 2}
              fill={`url(#p${id})`}
              stroke="rgba(170,170,160,0.25)"
              strokeWidth="0.6"
              transform={`rotate(${a + (i % 2 ? 4 : 0)} 100 100)`}
            />
          )
        })}
        <circle cx="100" cy="100" r="24" fill={`url(#c${id})`} />
        {Array.from({ length: 26 }).map((_, i) => {
          const a = i * 2.4
          const rr = Math.sqrt(i) * 3.8
          return <circle key={i} cx={100 + Math.cos(a) * rr} cy={100 + Math.sin(a) * rr} r="1.3" fill="rgba(150,95,10,0.45)" />
        })}
      </g>
    </motion.svg>
  )
}

/** Wild-flower sprig (thin stems with small pink buds) used in the "Why choose" panel. */
export function Wildflowers({ style }) {
  const buds = [
    [120, 300], [160, 250], [210, 210], [260, 190], [320, 170], [370, 150], [420, 200], [470, 180], [520, 160],
    [560, 220], [600, 190], [640, 240], [300, 260], [380, 280], [450, 260], [180, 340], [520, 300],
  ]
  return (
    <motion.svg
      viewBox="0 0 700 600"
      style={{ position: 'absolute', pointerEvents: 'none', filter: 'blur(0.8px)', opacity: 0.85, transformOrigin: '50% 100%', ...style }}
      animate={{ rotate: [-1.2, 1.2, -1.2] }}
      transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
      aria-hidden="true"
    >
      <g stroke="#6b4a3a" strokeWidth="2.2" fill="none" strokeLinecap="round" opacity="0.85">
        {buds.map(([x, y], i) => (
          <path key={i} d={`M${350 + (i % 5) * 6} 600 Q ${(x + 350) / 2} ${(y + 600) / 2 + 40} ${x} ${y}`} />
        ))}
      </g>
      {buds.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={7 + (i % 3) * 2} fill={i % 4 === 0 ? '#c46a86' : '#8b4b4b'} opacity="0.9" />
          <circle cx={x + 8} cy={y - 6} r={4} fill="#d58ba0" opacity="0.8" />
        </g>
      ))}
      {/* yellow bloom */}
      <g transform="translate(250 220)">
        {Array.from({ length: 16 }).map((_, i) => (
          <ellipse key={i} cx="0" cy="-34" rx="8" ry="30" fill="#f1b930" transform={`rotate(${i * 22.5})`} opacity="0.95" />
        ))}
        <circle r="14" fill="#7a4a12" />
      </g>
    </motion.svg>
  )
}
