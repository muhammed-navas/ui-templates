const INK = '#2B2340'
const s = { stroke: INK, strokeWidth: 2.4, strokeLinejoin: 'round', strokeLinecap: 'round' }

export const Clothing = {
  tee: (fill) => (
    <svg viewBox="0 0 64 64">
      <path {...s} fill={fill} d="M23 10 L12 14 L4 25 L12 31 L16 28 L16 56 L48 56 L48 28 L52 31 L60 25 L52 14 L41 10 Q32 18 23 10 Z" />
      <circle cx="27" cy="36" r="1.8" fill={INK} />
      <circle cx="37" cy="36" r="1.8" fill={INK} />
      <path {...s} fill="none" d="M29 42 q3 3 6 0" />
    </svg>
  ),
  dress: (fill) => (
    <svg viewBox="0 0 64 64">
      <path {...s} fill="none" d="M25 6 L26 14 M39 6 L38 14" />
      <path {...s} fill={fill} d="M24 14 L40 14 L38 26 L54 56 Q32 61 10 56 L26 26 Z" />
      <path {...s} fill="none" d="M26 26 L38 26" />
      <circle cx="24" cy="46" r="2" fill="#fff" />
      <circle cx="34" cy="40" r="2" fill="#fff" />
      <circle cx="42" cy="50" r="2" fill="#fff" />
    </svg>
  ),
  hoodie: (fill) => (
    <svg viewBox="0 0 64 64">
      <path {...s} fill={fill} d="M21 13 Q32 0 43 13 L54 18 L61 50 L52 52 L48 32 L48 58 L16 58 L16 32 L12 52 L3 50 L10 18 Z" />
      <path {...s} fill="none" d="M24 14 Q32 24 40 14" />
      <path {...s} fill="none" d="M29 21 L28 30 M35 21 L36 30" />
      <path {...s} fill="none" d="M22 46 L42 46 L40 54 L24 54 Z" />
    </svg>
  ),
  overalls: (fill) => (
    <svg viewBox="0 0 64 64">
      <path {...s} fill="none" d="M22 4 L24 20 M42 4 L40 20" />
      <path {...s} fill={fill} d="M20 20 L44 20 L46 34 L50 60 L36 60 L32 40 L28 60 L14 60 L18 34 Z" />
      <rect {...s} x="26" y="24" width="12" height="9" rx="2" fill="#fff" />
      <circle cx="24" cy="22.5" r="1.6" fill={INK} />
      <circle cx="40" cy="22.5" r="1.6" fill={INK} />
    </svg>
  ),
  sneaker: (fill) => (
    <svg viewBox="0 0 64 64">
      <path {...s} fill={fill} d="M5 42 L6 26 Q14 27 19 19 L29 23 Q39 33 55 35 Q60 37 60 43 L60 44 L5 44 Z" />
      <path {...s} fill="#fff" d="M5 44 L60 44 L60 49 Q32 52 5 49 Z" />
      <path {...s} fill="none" d="M22 25 L27 28 M25 22 L30 25" />
    </svg>
  ),
  beanie: (fill) => (
    <svg viewBox="0 0 64 64">
      <circle {...s} cx="32" cy="12" r="6" fill="#fff" />
      <path {...s} fill={fill} d="M12 44 Q11 18 32 18 Q53 18 52 44 Z" />
      <rect {...s} x="9" y="42" width="46" height="10" rx="5" fill={fill} />
      <path {...s} fill="none" d="M18 47 L18 47.1 M26 47 L26 47.1 M34 47 L34 47.1 M42 47 L42 47.1 M50 47 L50 47.1" />
    </svg>
  ),
  pajama: (fill) => (
    <svg viewBox="0 0 64 64">
      <path {...s} fill={fill} d="M22 6 L12 10 L5 26 L13 29 L16 22 L16 38 L14 60 L29 60 L32 42 L35 60 L50 60 L48 38 L48 22 L51 29 L59 26 L52 10 L42 6 Q32 13 22 6 Z" />
      <path {...s} fill="none" d="M26 22 q2.5 -2 5 0 M34 22 q2.5 -2 5 0" />
      <path {...s} fill="none" d="M16 38 L48 38" />
    </svg>
  ),
  bib: (fill) => (
    <svg viewBox="0 0 64 64">
      <path {...s} fill={fill} d="M20 8 Q32 22 44 8 Q56 14 54 34 Q52 56 32 58 Q12 56 10 34 Q8 14 20 8 Z" />
      <path {...s} fill="none" d="M24 38 q8 8 16 0" />
      <circle cx="25" cy="30" r="2" fill={INK} />
      <circle cx="39" cy="30" r="2" fill={INK} />
    </svg>
  ),
}

export const Icon = {
  bag: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M5 8h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8L5 8Z" />
      <path d="M9 8V6.5a3 3 0 0 1 6 0V8" />
    </svg>
  ),
  arrow: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  ),
  plus: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" {...p}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  ),
  check: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  ),
  star: (p) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
      <path d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3L2.9 9.5l6.3-.9L12 2.8Z" />
    </svg>
  ),
  mail: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <rect x="3" y="5" width="18" height="14" rx="3" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  ),
  phone: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M5 4h3.5l1.8 4.5-2.3 1.4a11 11 0 0 0 6.1 6.1l1.4-2.3L20 15.5V19a1.5 1.5 0 0 1-1.6 1.5A16 16 0 0 1 3.5 5.6 1.5 1.5 0 0 1 5 4Z" />
    </svg>
  ),
  pin: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M12 21s7-6.2 7-11.5a7 7 0 0 0-14 0C5 14.8 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </svg>
  ),
  menu: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" {...p}>
      <path d="M4 7h16M4 12h16M4 17h10" />
    </svg>
  ),
  close: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" {...p}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  ),
  instagram: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...p}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  ),
  pinterest: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" {...p}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M11 9.5c.5-1.5 4-1.8 4.3.8.3 2.4-1.6 4.2-3.4 3.6M11.5 10l-2 9" />
    </svg>
  ),
  youtube: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" {...p}>
      <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
      <path d="m10 9.5 5 2.5-5 2.5v-5Z" fill="currentColor" />
    </svg>
  ),
}
