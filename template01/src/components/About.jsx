import { motion } from 'framer-motion'
import { images } from '../assets'
import Img from './Img'
import { ArrowUpRight } from './icons'
import { Reveal, SplitText, ease } from './motion'

const cards = [
  {
    title: 'System-Driven Intelligence',
    text: 'This design showcases the dynamics of energy systems. It emphasizes real-time operations and interactions. The goal is to improve understanding of component efficiency and reliability.',
    cta: 'Learn More',
    img: images.solarRoof,
  },
  {
    title: 'Built for Scalable Efficiency',
    text: 'Boost energy efficiency in multiple sites while maintaining strong management and oversight practices. This approach not only conserves resources but also promotes sustainability across the board.',
    cta: 'Explore Platform',
    img: images.turbine,
    blue: true,
  },
  {
    title: 'Long-Term Sustainability',
    text: 'Reduce your carbon footprint and minimize energy waste with AI-driven suggestions. These smart tips empower you to make efficient and sustainable energy choices. Start using energy more wisely today!',
    cta: 'See Impact',
    img: images.windFarm,
  },
]

export default function About() {
  const copy =
    'empowers organizations to monitor and analyze energy usage across their facilities. It transforms complex energy data into actionable insights. Optimize your energy consumption with our innovative solutions.'
  return (
    <section className="section" id="platform" style={{ paddingTop: 40 }}>
      <div className="container">
        <div className="about-grid">
          <div>
            <Reveal>
              <span className="eyebrow">About Optivolt AI</span>
            </Reveal>
            <SplitText as="h2" className="h-section" style={{ marginTop: 26 }} text={['Built for Intelligent', 'Energy Optimization']} delay={0.1} />
          </div>
          <div>
            <p className="about-copy">
              <b>Optivolt AI </b>
              {copy.split(' ').map((w, i) => (
                <motion.span
                  key={i}
                  style={{ display: 'inline-block', marginRight: '0.24em' }}
                  initial={{ color: '#d3dbe6' }}
                  whileInView={{ color: '#7d8ba0' }}
                  viewport={{ once: true, margin: '0px 0px -20% 0px' }}
                  transition={{ duration: 0.5, delay: i * 0.035 }}
                >
                  {w}
                </motion.span>
              ))}
            </p>
            <div className="about-thumbs">
              {[images.windFarm, images.solarRoof].map((src, i) => (
                <Reveal key={i} delay={0.2 + i * 0.12} className="thumb img-frame" scale={0.92}>
                  <Img src={src} />
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        <div className="cards-3">
          {cards.map((c, i) => (
            <motion.article
              key={c.title}
              className={`fcard ${c.blue ? 'is-blue' : ''}`}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px 0px -10% 0px' }}
              transition={{ duration: 1, ease, delay: i * 0.12 }}
            >
              <div className="img-frame">
                <Img src={c.img} alt={c.title} />
              </div>
              <div className="fcard-body">
                <h3>{c.title}</h3>
                <p>{c.text}</p>
                <a href="#features" className={`btn btn--sm ${c.blue ? 'btn--ghost-light' : 'btn--outline'}`}>
                  {c.cta}
                  <span className="btn-icon">
                    <ArrowUpRight size={13} />
                  </span>
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
