import { useRef } from 'react'
import Blob from './Blob.jsx'
import { useScrollProgress } from './motion.jsx'

const a = ['Organic cotton', 'No scratchy tags', 'Roll-up cuffs', 'Puddle-proof']
const b = ['Plant-based dyes', 'Flat seams', 'Made to be handed down', 'Washes like a dream']
const colors = ['purple', 'mint', 'coral', 'yellow']
const faces = ['sleepy', 'curious', 'wink', 'surprised']

function Row({ words, outline, offset }) {
  const items = [...words, ...words, ...words]
  return (
    <div className={`marquee__row ${outline ? 'marquee__row--outline' : ''}`}>
      {items.map((w, i) => (
        <span className="marquee__item" key={i}>
          {w}
          <Blob color={colors[(i + offset) % 4]} face={faces[(i + offset) % 4]} size={52} />
        </span>
      ))}
    </div>
  )
}

/** Two rows of words that slide in opposite directions as you scroll. */
export default function Marquee() {
  const ref = useRef(null)
  useScrollProgress(ref)
  return (
    <section className="marquee" ref={ref} aria-label="What makes Bloop different">
      <Row words={a} offset={0} />
      <Row words={b} offset={2} outline />
    </section>
  )
}
