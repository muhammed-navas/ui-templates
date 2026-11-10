import { DESTINATIONS } from '../data.js'
import { Reveal, SplitText } from './motion.jsx'

export default function Destinations() {
  return (
    <section className="section dests" id="destinations">
      <div className="container">
        <div className="shead">
          <h2 className="shead__title shead__title--bold">
            <SplitText as="span" text="Explore Top Destinations" className="shead__line" />
          </h2>
          <Reveal delay={0.2} y={12}>
            <p className="shead__sub">Get exclusive flight deals to your favorite cities.</p>
          </Reveal>
        </div>

        <div className="dgrid">
          {DESTINATIONS.map((d, i) => (
            <Reveal key={d.city} as="a" href="#search" className="dcard" delay={(i % 3) * 0.08} y={40}>
              <img src={d.img} alt={d.city} loading="lazy" />
              <div className="dcard__info">
                <div>
                  <strong>{d.city}</strong>
                  <span>{d.dates}</span>
                </div>
                <div className="dcard__price">
                  <small>Economy From</small>
                  <b>USD ${d.price}</b>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
