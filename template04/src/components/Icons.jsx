let uid = 0

export function LogoMark({ size = 28, white = false }) {
  const id = `lg${++uid}`
  return (
    <svg width={size} height={size * 0.82} viewBox="0 0 34 28" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="28" gradientUnits="userSpaceOnUse">
          <stop stopColor={white ? '#fff' : '#7ea6ff'} />
          <stop offset="1" stopColor={white ? '#e6eeff' : '#3466ee'} />
        </linearGradient>
      </defs>
      <path d="M1 3h9.5L17 13.5 23.5 3H33L17 27z" fill={`url(#${id})`} />
      <path d="M1 3h9.5L17 13.5 12.2 21z" fill={white ? '#c9d8ff' : '#fff'} opacity={white ? 0.55 : 0.28} />
      <path d="M10.5 3H17l-3.2 5.2z" fill="#fff" opacity=".35" />
    </svg>
  )
}

export function Logo({ white }) {
  return (
    <a href="#top" className={`logo ${white ? 'logo--white' : ''}`} aria-label="Flowa home">
      <LogoMark white={white} />
      <span>Flowa</span>
    </a>
  )
}

export function Check() {
  return (
    <svg className="check" width="16" height="14" viewBox="0 0 16 14" aria-hidden="true">
      <path d="M1 1.5h4.4L9 7l-3.6 5.5H1L4.6 7z" fill="#4b7cf3" />
      <path d="M6 1.5h4.4L14 7l-3.6 5.5H6L9.6 7z" fill="#86a8fb" />
    </svg>
  )
}

export const Arrow = () => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M5 11 11 5M6 5h5v5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export const Sparkle = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M12 3c.6 3.9 2.1 5.4 6 6-3.9.6-5.4 2.1-6 6-.6-3.9-2.1-5.4-6-6 3.9-.6 5.4-2.1 6-6Z" fill="currentColor" />
    <path d="M18.5 14c.3 1.8 1 2.5 2.8 2.8-1.8.3-2.5 1-2.8 2.8-.3-1.8-1-2.5-2.8-2.8 1.8-.3 2.5-1 2.8-2.8Z" fill="currentColor" opacity=".7" />
  </svg>
)

const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round' }

export const I = {
  users: (
    <svg width="14" height="14" viewBox="0 0 24 24" {...stroke}><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5" /><path d="M16 4.8a3.3 3.3 0 0 1 0 6.4M18 14.8c1.9.7 3.1 2.4 3.5 5.2" /></svg>
  ),
  rate: (
    <svg width="14" height="14" viewBox="0 0 24 24" {...stroke}><circle cx="12" cy="12" r="9" /><path d="M14.8 9.2c-.5-.9-1.6-1.4-2.8-1.4-1.6 0-2.8.8-2.8 2.1 0 2.9 5.8 1.5 5.8 4.3 0 1.3-1.3 2.1-3 2.1-1.3 0-2.4-.6-2.9-1.5M12 6.3v1.5M12 16.8v1.4" /></svg>
  ),
  revenue: (
    <svg width="14" height="14" viewBox="0 0 24 24" {...stroke}><rect x="3" y="6" width="18" height="13" rx="3" /><path d="M3 10h18M7 15h3" /></svg>
  ),
  inbox: (
    <svg width="14" height="14" viewBox="0 0 24 24" {...stroke}><rect x="3" y="4" width="18" height="16" rx="3" /><path d="M3 13h5l1.5 2.5h5L16 13h5" /></svg>
  ),
  chart: (
    <svg width="14" height="14" viewBox="0 0 24 24" {...stroke}><path d="M4 20V10M10 20V4M16 20v-7M21 20H3" /></svg>
  ),
  cal: (
    <svg width="13" height="13" viewBox="0 0 24 24" {...stroke}><rect x="3.5" y="5" width="17" height="15" rx="3" /><path d="M3.5 10h17M8 3v4M16 3v4" /></svg>
  ),
  filter: (
    <svg width="13" height="13" viewBox="0 0 24 24" {...stroke}><path d="M4 5h16l-6.2 7.4V19l-3.6-1.8v-4.8z" /></svg>
  ),
  clock: (
    <svg width="11" height="11" viewBox="0 0 24 24" {...stroke}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
  ),
  db: (
    <svg width="13" height="13" viewBox="0 0 24 24" {...stroke}><ellipse cx="12" cy="6" rx="7" ry="3" /><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" /></svg>
  ),
  pulse: (
    <svg width="13" height="13" viewBox="0 0 24 24" {...stroke}><path d="M3 12h4l2.5-6 5 12 2.5-6h4" /></svg>
  ),
  bulb: (
    <svg width="13" height="13" viewBox="0 0 24 24" {...stroke}><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3Z" /></svg>
  ),
  warn: (
    <svg width="15" height="15" viewBox="0 0 24 24" {...stroke}><path d="M12 4 2.8 19.5h18.4z" /><path d="M12 10v4M12 17h.01" /></svg>
  ),
  trend: (
    <svg width="15" height="15" viewBox="0 0 24 24" {...stroke}><path d="M4 17 10 11l3.5 3.5L20 8M15 8h5v5" /></svg>
  ),
  dots: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="1.7" /><circle cx="12" cy="12" r="1.7" /><circle cx="12" cy="19" r="1.7" /></svg>
  ),
  chev: (
    <svg width="12" height="12" viewBox="0 0 24 24" {...stroke}><path d="m9 6 6 6-6 6" /></svg>
  ),
  chevUp: (
    <svg width="12" height="12" viewBox="0 0 24 24" {...stroke}><path d="m6 15 6-6 6 6" /></svg>
  ),
  building: (
    <svg width="15" height="15" viewBox="0 0 24 24" {...stroke}><path d="M4 21V8l6-4v17M10 21h10V11l-10-3M14 14h2M14 17h2M7 11h0M7 14h0M7 17h0" /></svg>
  ),
}
