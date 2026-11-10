import { FEATURES, IMG } from '../data.js'
import { Arrow, Check } from './icons.jsx'
import { Reveal, SplitText } from './motion.jsx'

export default function Overview() {
  return (
    <section className="section" id="overview">
      <div className="container overview">
        <Reveal className="overview__img card-img" y={40}>
          <img src={IMG.overview} alt="Private jet on the tarmac at sunset" loading="lazy" />
          <div className="boarding" aria-hidden="true">
            <div>
              <small>From</small>
              <strong>ZRH</strong>
              <span>Zurich</span>
            </div>
            <span className="boarding__path">
              <i />
            </span>
            <div>
              <small>To</small>
              <strong>JTR</strong>
              <span>Santorini</span>
            </div>
          </div>
        </Reveal>

        <div className="overview__body">
          <Reveal y={12}>
            <span className="tag">The Experience</span>
          </Reveal>
          <h2 className="overview__title">
            <SplitText as="span" text="Fly your way, from" className="shead__line" />
            <SplitText as="span" text="gate to destination." className="shead__line" delay={0.12} />
          </h2>
          <Reveal delay={0.2} y={16}>
            <p className="overview__lead">
              Flexible fares, fair prices and real people on call,
              <br /> so every trip feels as easy as first class.
            </p>
          </Reveal>

          <Reveal className="flist" delay={0.28} y={24}>
            {FEATURES.map((f, i) => (
              <div className="flist__item" key={f.title} style={{ '--i': i }}>
                <span className="tick tick--dark">
                  <Check size={12} />
                </span>
                <div>
                  <strong>{f.title}</strong>
                  <p>{f.text}</p>
                </div>
              </div>
            ))}
          </Reveal>

          <Reveal delay={0.36} y={16}>
            <a href="#search" className="btn btn--dark">
              <Arrow /> Plan a Trip
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
