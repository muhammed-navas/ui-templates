import { useEffect, useRef, useState } from 'react'
import Blob from './Blob.jsx'
import { Reveal, SplitText } from './motion.jsx'

const reasons = [
  {
    color: 'purple',
    face: 'sleepy',
    title: 'Nothing itches',
    text: 'No tags, flat seams, and cotton soft enough that bedtime negotiations get one argument shorter.',
  },
  {
    color: 'mint',
    face: 'curious',
    title: 'Built for climbing',
    text: 'Gusseted knees and four-way stretch. Every pair gets a week on the playground before it goes on sale.',
  },
  {
    color: 'coral',
    face: 'wink',
    title: 'Lasts an extra season',
    text: 'Roll-up cuffs and button-adjust waists, so the 4–5 still fits when they’re suddenly six.',
  },
  {
    color: 'yellow',
    face: 'surprised',
    title: 'Kinder to the planet',
    text: 'Plant-based dyes, plastic-free mailers, and outgrown pieces come back to us for store credit.',
  },
]

export default function WhyKids() {
  const [active, setActive] = useState(0)
  const items = useRef([])

  // whichever reason crosses the middle of the screen becomes active
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number(e.target.dataset.i))
        })
      },
      { rootMargin: '-45% 0px -45% 0px' }
    )
    items.current.forEach((el) => el && io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <section className="section why" id="why">
      <div className="container">
        <div className="head">
          <SplitText text="Why kids actually like wearing them." />
          <Reveal as="p" delay={0.2}>
            Our toughest critics are a panel of very honest five-year-olds. Here’s what got past them.
          </Reveal>
        </div>

        <div className="why__layout">
          <div className="why__stage" data-color={reasons[active].color}>
            <div className="why__disc" />
            {reasons.map((r, i) => (
              <div key={r.color} className={`why__blob ${i === active ? 'is-active' : ''}`}>
                <Blob color={r.color} face={r.face} size={280} track={i === active} />
              </div>
            ))}
            <span className="why__count">
              0{active + 1} <em>/ 04</em>
            </span>
          </div>

          <ol className="why__list">
            {reasons.map((r, i) => (
              <li
                key={r.title}
                data-i={i}
                ref={(el) => (items.current[i] = el)}
                className={`why__item ${i === active ? 'is-active' : ''}`}
              >
                <Reveal>
                  <div className="why__mini">
                    <Blob color={r.color} face={r.face} size={72} />
                  </div>
                  <span className="why__num">0{i + 1}</span>
                  <h3>{r.title}</h3>
                  <p>{r.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
