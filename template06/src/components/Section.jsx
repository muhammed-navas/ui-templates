import { Reveal, SplitText } from './motion.jsx'

/** Centered section header: pill + two-line heading + sub. */
export default function SectionHead({ tag, title, sub, dark = false, tagDark = false }) {
  return (
    <div className={`shead ${dark ? 'shead--dark' : ''}`}>
      <Reveal y={12}>
        <span className={`tag ${tagDark ? 'tag--dark' : ''}`}>{tag}</span>
      </Reveal>
      <h2 className="shead__title">
        {title.map((line, i) => (
          <SplitText key={line} as="span" text={line} delay={0.08 + i * 0.12} className="shead__line" />
        ))}
      </h2>
      {sub && (
        <Reveal delay={0.25} y={16}>
          <p className="shead__sub">{sub}</p>
        </Reveal>
      )}
    </div>
  )
}
