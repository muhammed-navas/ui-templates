import SectionHead from './SectionHead.jsx'
import { Reveal } from './motion.jsx'
import { lineup } from '../data.js'

export default function LineUp() {
  return (
    <section className="section">
      <div className="container">
        <SectionHead>Latest Line-up</SectionHead>
        <div className="lineup">
          {lineup.map((item, i) => (
            <Reveal key={item.name} className="line-card hover-zoom" delay={0.1 * i}>
              <h4>{item.name}</h4>
              <div className="photo">
                <img src={item.img} alt={item.name} loading="lazy" />
              </div>
              <a href="#" className="btn btn-dark btn-xs">Shop Now</a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
