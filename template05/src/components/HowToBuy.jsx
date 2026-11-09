import { useRef } from 'react'
import Blob from './Blob.jsx'
import { Reveal, SplitText, useScrollProgress } from './motion.jsx'

const steps = [
  { color: 'purple', face: 'sleepy', title: 'Find their size', text: 'Go by height, not age — our size guide takes thirty seconds and a tape measure.' },
  { color: 'mint', face: 'curious', title: 'Fill your bag', text: 'Mix colours however you like. Three pieces or more and 15% comes off automatically.' },
  { color: 'coral', face: 'wink', title: 'Check out', text: 'Card, Apple Pay or PayPal. No account needed, no newsletter sneaked in.' },
  { color: 'yellow', face: 'surprised', title: 'Watch the door', text: 'Two to four days, in a box you can recycle. Something not right? Send it back free.' },
]

export default function HowToBuy() {
  const track = useRef(null)
  // line fills from the first step to the last as the row scrolls through the middle of the screen
  useScrollProgress(track, (r, vh) => (vh * 0.8 - r.top) / (vh * 0.5))

  return (
    <section className="section" id="how">
      <div className="container">
        <div className="head">
          <SplitText text="Ordering takes about two minutes." />
          <Reveal as="p" delay={0.2}>
            No accounts, no hoops. If you get stuck, a real person answers the chat.
          </Reveal>
        </div>

        <div className="steps" ref={track}>
          <div className="steps__line px" aria-hidden="true">
            <span />
          </div>
          <ol>
            {steps.map((s, i) => (
              <Reveal as="li" key={s.title} className="step" delay={i * 0.12}>
                <div className="step__badge">
                  <Blob color={s.color} face={s.face} size={96} />
                  <span className="step__num">{i + 1}</span>
                </div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>

        <Reveal className="banner">
          <div>
            <h3>First order? Take 10% off.</h3>
            <p>
              Use <code>HELLOBLOOP</code> at checkout. Shipping’s free over $50.
            </p>
          </div>
          <a href="#shop" className="btn btn--dark">Start shopping</a>
        </Reveal>
      </div>
    </section>
  )
}
