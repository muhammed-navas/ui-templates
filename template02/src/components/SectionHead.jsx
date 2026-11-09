import { Reveal } from './motion.jsx'

export default function SectionHead({ children }) {
  return (
    <div className="section-head">
      <Reveal as="h2" className="section-title">{children}</Reveal>
      <Reveal delay={0.15}>
        <a href="#" className="pill btn-outline" style={{ transition: 'all .4s var(--ease)' }}>View All</a>
      </Reveal>
    </div>
  )
}
