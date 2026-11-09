import { Reveal } from './Motion.jsx'

const logos = [
  {
    name: 'Epicurious',
    icon: (
      <svg width="16" height="20" viewBox="0 0 16 20" fill="currentColor"><rect x="0" y="2" width="4" height="16" rx="2" /><rect x="6" y="6" width="4" height="12" rx="2" /><rect x="12" y="10" width="4" height="8" rx="2" /></svg>
    ),
  },
  {
    name: 'Acme Corp',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 1c.9 6.2 4.8 10.1 11 11-6.2.9-10.1 4.8-11 11-.9-6.2-4.8-10.1-11-11 6.2-.9 10.1-4.8 11-11Z" /></svg>
    ),
  },
  {
    name: 'CloudWatch',
    icon: (
      <svg width="22" height="18" viewBox="0 0 24 18" fill="currentColor"><path d="M7 17a6 6 0 0 1-.6-12A7 7 0 0 1 19.6 7 5 5 0 0 1 18 17z" /></svg>
    ),
  },
  {
    name: 'Nietzsche',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
        {Array.from({ length: 12 }).map((_, i) => {
          const a = (i * Math.PI) / 6
          return <line key={i} x1={12 + Math.cos(a) * 4.5} y1={12 + Math.sin(a) * 4.5} x2={12 + Math.cos(a) * 10} y2={12 + Math.sin(a) * 10} />
        })}
      </svg>
    ),
  },
  {
    name: 'Polymath',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><circle cx="12" cy="12" r="9" /></svg>
    ),
  },
]

export default function Logos() {
  const row = [...logos, ...logos]
  return (
    <section className="logos" id="about">
      <Reveal className="logos__title">Trusted by 2,000+ sales teams</Reveal>
      <Reveal delay={0.1} className="logos__track">
        <div className="logos__row">
          {row.map((l, i) => (
            <div className="logos__item" key={i}>
              {l.icon}
              <span>{l.name}</span>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  )
}
