const base = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' }

export const LogoMark = ({ size = 22, ...p }) => (
  <svg width={size * 1.3} height={size} viewBox="0 0 34 26" {...p}>
    <path d="M31 3.5C23 8 17.5 23 9.5 23 5.4 23 3 18.6 3 13s2.4-10 6.5-10C17.5 3 23 18 31 22.5" fill="none" stroke="currentColor" strokeWidth="3.6" strokeLinecap="round" />
  </svg>
)

export const Logo = ({ className = '' }) => (
  <span className={`logo ${className}`}>
    <LogoMark />
    <span>OXMIO</span>
  </span>
)

export const ArrowUpRight = (p) => (<svg width="14" height="14" viewBox="0 0 24 24" {...base} {...p}><path d="M7 17 17 7M8 7h9v9" /></svg>)
export const ArrowLeft = (p) => (<svg width="16" height="16" viewBox="0 0 24 24" {...base} {...p}><path d="M15 18l-6-6 6-6" /></svg>)
export const ArrowRight = (p) => (<svg width="16" height="16" viewBox="0 0 24 24" {...base} {...p}><path d="M9 18l6-6-6-6" /></svg>)
export const ChevronDown = (p) => (<svg width="12" height="12" viewBox="0 0 24 24" {...base} {...p}><path d="M6 9l6 6 6-6" /></svg>)
export const ChevronUp = (p) => (<svg width="12" height="12" viewBox="0 0 24 24" {...base} {...p}><path d="M18 15l-6-6-6 6" /></svg>)
export const Menu = (p) => (<svg width="16" height="16" viewBox="0 0 24 24" {...base} {...p}><path d="M4 7h16M7 12h13M4 17h16" /></svg>)
export const Search = (p) => (<svg width="16" height="16" viewBox="0 0 24 24" {...base} {...p}><circle cx="11" cy="11" r="6.5" /><path d="M20 20l-4.2-4.2" /></svg>)
export const User = (p) => (<svg width="16" height="16" viewBox="0 0 24 24" {...base} {...p}><circle cx="12" cy="8" r="3.8" /><path d="M4.5 20c1.4-3.6 4.2-5.4 7.5-5.4s6.1 1.8 7.5 5.4" /></svg>)
export const Bag = (p) => (<svg width="16" height="16" viewBox="0 0 24 24" {...base} {...p}><path d="M5 8h14l-1 12H6L5 8z" /><path d="M9 8V6.5a3 3 0 0 1 6 0V8" /></svg>)
export const Plus = (p) => (<svg width="14" height="14" viewBox="0 0 24 24" {...base} strokeWidth="2" {...p}><path d="M12 5v14M5 12h14" /></svg>)
export const Heart = (p) => (<svg width="15" height="15" viewBox="0 0 24 24" {...base} {...p}><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" /></svg>)
export const Mail = (p) => (<svg width="14" height="14" viewBox="0 0 24 24" {...base} {...p}><rect x="3.5" y="5.5" width="17" height="13" rx="2" /><path d="M4 7l8 6 8-6" /></svg>)
export const Atom = (p) => (<svg width="12" height="12" viewBox="0 0 24 24" {...base} {...p}><circle cx="12" cy="12" r="1.6" /><ellipse cx="12" cy="12" rx="9" ry="3.6" /><ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)" /><ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(120 12 12)" /></svg>)

export const Social = {
  Facebook: (p) => (<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M14 8.5V6.8c0-.8.5-1.3 1.4-1.3H17V2.2h-2.6C11.6 2.2 10.6 4 10.6 6.4v2.1H8V12h2.6v9.8H14V12h2.6l.5-3.5H14z" /></svg>),
  Twitter: (p) => (<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M17.8 3h3.1l-6.8 7.8 8 10.2h-6.3l-4.9-6.4L5.3 21H2.2l7.3-8.3L1.9 3h6.4l4.4 5.9L17.8 3zm-1.1 16.2h1.7L7.2 4.7H5.4l11.3 14.5z" /></svg>),
  Instagram: (p) => (<svg width="13" height="13" viewBox="0 0 24 24" {...base} {...p}><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="3.8" /><circle cx="17" cy="7" r=".6" fill="currentColor" /></svg>),
  TikTok: (p) => (<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M16.6 2h-3.4v13.3a2.9 2.9 0 1 1-2.9-2.9c.3 0 .6 0 .9.1V9a6.4 6.4 0 1 0 5.4 6.3V8.6a8.2 8.2 0 0 0 4.4 1.4V6.6a4.6 4.6 0 0 1-4.4-4.6z" /></svg>),
  LinkedIn: (p) => (<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4v11H3v-11zm7 0h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6v5.4h-4v-4.8c0-1.2 0-2.6-1.6-2.6s-1.9 1.3-1.9 2.5v4.9h-4v-11z" /></svg>),
}

export const UsFlag = () => (
  <svg width="18" height="12" viewBox="0 0 19 13" style={{ borderRadius: 2, display: 'block' }}>
    <rect width="19" height="13" fill="#fff" />
    {[0, 2, 4, 6, 8, 10, 12].map((y) => <rect key={y} y={y} width="19" height="1" fill="#C7343B" />)}
    <rect width="8" height="7" fill="#2E3E80" />
  </svg>
)
