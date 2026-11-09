const base = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round' }

export const Spark = ({ size = 28, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" {...base} strokeWidth={2.2} {...p}>
    <path d="M16 3v26M3 16h26M6.8 6.8l18.4 18.4M25.2 6.8 6.8 25.2" />
    <circle cx="16" cy="16" r="2.4" fill="currentColor" stroke="none" />
  </svg>
)

export const ArrowUpRight = ({ size = 16, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} strokeWidth={2} {...p}>
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
)

export const Chevron = ({ size = 16, dir = 'right', ...p }) => {
  const r = { right: 0, down: 90, left: 180, up: 270 }[dir]
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} strokeWidth={2} style={{ transform: `rotate(${r}deg)` }} {...p}>
      <path d="m9 6 6 6-6 6" />
    </svg>
  )
}

export const Plus = ({ size = 14, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} strokeWidth={2} {...p}>
    <path d="M12 5v14M5 12h14" />
  </svg>
)

export const Dots = ({ size = 14, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" {...p}>
    <circle cx="5" cy="12" r="1.6" />
    <circle cx="12" cy="12" r="1.6" />
    <circle cx="19" cy="12" r="1.6" />
  </svg>
)

export const Menu = ({ size = 24, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} {...p}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
)

export const Bolt = (p) => (
  <svg width={16} height={16} viewBox="0 0 24 24" {...base} {...p}>
    <path d="M13 2 4 14h7l-1 8 9-12h-7z" />
  </svg>
)
export const Gauge = (p) => (
  <svg width={16} height={16} viewBox="0 0 24 24" {...base} {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="m12 12 4-3" />
  </svg>
)
export const Building = (p) => (
  <svg width={16} height={16} viewBox="0 0 24 24" {...base} {...p}>
    <rect x="5" y="3" width="14" height="18" rx="2" />
    <path d="M9 7h1M14 7h1M9 11h1M14 11h1M9 15h1M14 15h1" />
  </svg>
)
export const Battery = (p) => (
  <svg width={16} height={16} viewBox="0 0 24 24" {...base} {...p}>
    <rect x="7" y="4" width="10" height="17" rx="2" />
    <path d="M10 2h4M10 14h4" />
  </svg>
)
export const Fan = (p) => (
  <svg width={16} height={16} viewBox="0 0 24 24" {...base} {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 12c0-3 1-5 3-5s2 3-3 5c3 0 5 1 5 3s-3 2-5-3c0 3-1 5-3 5s-2-3 3-5c-3 0-5-1-5-3s3-2 5 3" />
  </svg>
)
export const Sun = (p) => (
  <svg width={16} height={16} viewBox="0 0 24 24" {...base} {...p}>
    <path d="M4 20h16M6 20l2-8h8l2 8M10 12v8M14 12v8M7 16h10" />
    <path d="M12 3v2M7 5l1 1.5M17 5l-1 1.5" />
  </svg>
)
export const Sensor = (p) => (
  <svg width={16} height={16} viewBox="0 0 24 24" {...base} {...p}>
    <circle cx="12" cy="12" r="2" />
    <path d="M8 8a6 6 0 0 0 0 8M16 8a6 6 0 0 1 0 8M5 5a10 10 0 0 0 0 14M19 5a10 10 0 0 1 0 14" />
  </svg>
)
export const Stars = (p) => (
  <svg width={16} height={16} viewBox="0 0 24 24" {...base} {...p}>
    <path d="M10 3 11.8 8.2 17 10l-5.2 1.8L10 17l-1.8-5.2L3 10l5.2-1.8zM18 14l.9 2.1L21 17l-2.1.9L18 20l-.9-2.1L15 17l2.1-.9z" />
  </svg>
)
export const Cog = (p) => (
  <svg width={16} height={16} viewBox="0 0 24 24" {...base} {...p}>
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-2.7 1.1V21a2 2 0 1 1-4 0v-.1a1.6 1.6 0 0 0-2.7-1.1l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.6 1.6 0 0 0 3.6 14H3a2 2 0 1 1 0-4h.1a1.6 1.6 0 0 0 1.1-2.7l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.6 1.6 0 0 0 9.7 3.6V3a2 2 0 1 1 4 0v.1a1.6 1.6 0 0 0 2.7 1.1l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0 1.1 2.7H21a2 2 0 1 1 0 4h-.1a1.6 1.6 0 0 0-1.5 1.3z" />
  </svg>
)
export const Leaf = (p) => (
  <svg width={16} height={16} viewBox="0 0 24 24" {...base} {...p}>
    <path d="M5 19c0-9 6-14 15-14 0 9-5 15-14 15M5 19l8-8" />
  </svg>
)
export const Grid = (p) => (
  <svg width={16} height={16} viewBox="0 0 24 24" {...base} {...p}>
    <rect x="4" y="4" width="6" height="6" rx="1.5" />
    <rect x="14" y="4" width="6" height="6" rx="1.5" />
    <rect x="4" y="14" width="6" height="6" rx="1.5" />
    <rect x="14" y="14" width="6" height="6" rx="1.5" />
  </svg>
)
export const Report = (p) => (
  <svg width={16} height={16} viewBox="0 0 24 24" {...base} {...p}>
    <rect x="5" y="3" width="14" height="18" rx="2" />
    <path d="M9 8h6M9 12h6M9 16h3" />
  </svg>
)
export const Calendar = (p) => (
  <svg width={16} height={16} viewBox="0 0 24 24" {...base} {...p}>
    <rect x="4" y="5" width="16" height="15" rx="2" />
    <path d="M4 10h16M9 3v4M15 3v4" />
  </svg>
)
export const Bell = (p) => (
  <svg width={16} height={16} viewBox="0 0 24 24" {...base} {...p}>
    <path d="M6 16V11a6 6 0 1 1 12 0v5l2 2H4zM10 21h4" />
  </svg>
)
