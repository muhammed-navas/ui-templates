import { OFFERS } from '../data.js'
import { Reveal, SplitText } from './motion.jsx'

export default function Offers() {
  return (
    <section className="section offers" id="offers">
      <div className="container">
        <div className="shead shead--light">
          <h2 className="shead__title">
            <SplitText as="span" text="Special Offers" className="shead__line" />
          </h2>
          <Reveal delay={0.2} y={10}>
            <a href="#destinations" className="viewall">
              View all
            </a>
          </Reveal>
        </div>

        <div className="ogrid">
          {OFFERS.map((o, i) => (
            <Reveal key={o.city} as="a" href="#search" className="ocard" style={{ '--i': i }} delay={i * 0.1} y={50}>
              <img src={o.img} alt={o.city} loading="lazy" />
              <span className="ocard__fog" aria-hidden="true" />
              <span className="ocard__label">
                {o.city}
                <small>{o.deal}</small>
              </span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
