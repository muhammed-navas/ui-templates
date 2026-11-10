const base = { fill: 'none', stroke: 'currentColor', strokeLinecap: 'round', strokeLinejoin: 'round' }

export const Arrow = ({ size = 12 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" {...base} strokeWidth="1.8" aria-hidden="true">
    <path d="M8 13V3M3.5 7.5 8 3l4.5 4.5" />
  </svg>
)

export const Check = ({ size = 14, w = 2 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" {...base} strokeWidth={w} aria-hidden="true">
    <path d="M3.5 8.5 6.5 11.5 12.5 4.5" />
  </svg>
)

export const Plus = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" {...base} strokeWidth="1.5" aria-hidden="true">
    <path d="M8 3v10M3 8h10" />
  </svg>
)

export const Hourglass = ({ size = 11 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" {...base} strokeWidth="1.6" aria-hidden="true">
    <path d="M4 2h8M4 14h8M5 2c0 3 6 3 6 6s-6 3-6 6M11 2c0 3-6 3-6 6s6 3 6 6" />
  </svg>
)

export const Verified = ({ size = 13 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true">
    <circle cx="8" cy="8" r="7.5" fill="#fff" />
    <path d="M5 8.2 7 10.2 11 6" fill="none" stroke="#111" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export const Logo = () => (
  <span className="logo">
    <span className="logo__mark" aria-hidden="true">
      <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round">
        <path d="M4 3v6a4 4 0 0 0 8 0V3" />
      </svg>
    </span>
    Craiteria
  </span>
)

/* Abstract mono marks for the logo strip */
export const BrandMark = ({ i }) => {
  const marks = [
    <path key="0" d="M8 1v14M1 8h14" strokeWidth="3" />,
    <path key="1" d="M2 14 8 2M6 14 12 2M10 14l4-8" strokeWidth="2" />,
    <rect key="2" x="2" y="2" width="12" height="12" rx="4" strokeWidth="2.4" />,
    <path key="3" d="M8 1.5 14 5v6l-6 3.5L2 11V5z" strokeWidth="2.4" />,
    <path key="4" d="M8 1.5 14 5v6l-6 3.5L2 11V5zM8 8v6.5M2 5l6 3 6-3" strokeWidth="1.6" />,
    <path key="5" d="M2 2h5v5H2zM9 9h5v5H9zM9 2h5v5M2 9h5v5" strokeWidth="1.8" />,
    <path key="6" d="M8 1v14M1 8h14M3 3l10 10M13 3 3 13" strokeWidth="2" />,
  ]
  return (
    <svg width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {marks[i % marks.length]}
    </svg>
  )
}

/* ---------- Travel icons ---------- */

const Icon = ({ size = 16, w = 1.5, children }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" {...base} strokeWidth={w} aria-hidden="true">
    {children}
  </svg>
)

export const Plane = (p) => (
  <Icon {...p}>
    <path d="M14.2 1.8c-.6-.6-1.6-.5-2.2.1L9.4 4.5 3 2.6 1.8 3.8l5.1 3.1-2.6 2.6-2-.5-.9.9 2.5 1.5 1.5 2.5.9-.9-.5-2 2.6-2.6 3.1 5.1 1.2-1.2-1.9-6.4 2.6-2.6c.6-.6.7-1.6.1-2.2z" />
  </Icon>
)

export const Takeoff = (p) => (
  <Icon {...p}>
    <path d="M2 13.5h12M2.6 9.2l1.6 1.6c.3.3.8.4 1.2.3l8.3-2.6c.7-.2 1.1-1 .8-1.7-.2-.6-.9-1-1.6-.8l-2.6.8L6.6 3.5 5 4l2.2 3.7-2.6.8-1.4-1.1-1.1.3z" />
  </Icon>
)

export const Landing = (p) => (
  <Icon {...p}>
    <path d="M2 13.5h12M2.4 3.6l.2 3.4c0 .4.3.8.7.9l8.3 2.5c.7.2 1.5-.2 1.6-.9.2-.7-.2-1.3-.9-1.5l-2.6-.8-1.4-4.6-1.6-.5.6 4.3-2.6-.8-.6-1.7z" />
  </Icon>
)

export const Globe = (p) => (
  <Icon {...p}>
    <circle cx="8" cy="8" r="6.2" />
    <path d="M1.8 8h12.4M8 1.8c1.7 1.8 2.5 3.8 2.5 6.2S9.7 12.4 8 14.2C6.3 12.4 5.5 10.4 5.5 8S6.3 3.6 8 1.8z" />
  </Icon>
)

export const Ticket = (p) => (
  <Icon {...p}>
    <path d="M2 4.5h12v2a1.5 1.5 0 0 0 0 3v2H2v-2a1.5 1.5 0 0 0 0-3z" />
    <path d="M10 4.5v7" strokeDasharray="1.2 1.4" />
  </Icon>
)

export const Calendar = (p) => (
  <Icon {...p}>
    <rect x="2" y="3" width="12" height="11" rx="2" />
    <path d="M2 6.5h12M5.5 1.8v2.4M10.5 1.8v2.4" />
  </Icon>
)

export const Users = (p) => (
  <Icon {...p}>
    <circle cx="6" cy="5.5" r="2.4" />
    <path d="M1.8 13.5c.4-2.3 2.1-3.6 4.2-3.6s3.8 1.3 4.2 3.6M10.6 3.3a2.3 2.3 0 0 1 0 4.4M12 10.2c1.2.5 2 1.6 2.2 3.3" />
  </Icon>
)

export const Swap = (p) => (
  <Icon {...p}>
    <path d="M4.5 2.5 2 5l2.5 2.5M2 5h11M11.5 8.5 14 11l-2.5 2.5M14 11H3" />
  </Icon>
)

export const Pin = (p) => (
  <Icon {...p}>
    <path d="M8 14.2s4.6-4.2 4.6-7.6a4.6 4.6 0 1 0-9.2 0c0 3.4 4.6 7.6 4.6 7.6z" />
    <circle cx="8" cy="6.5" r="1.7" />
  </Icon>
)

export const Search = (p) => (
  <Icon {...p}>
    <circle cx="7" cy="7" r="4.6" />
    <path d="m10.5 10.5 3.3 3.3" />
  </Icon>
)

export const Chevron = (p) => (
  <Icon {...p}>
    <path d="m4.5 6 3.5 3.5L11.5 6" />
  </Icon>
)
