import { Reveal, PhotoReveal } from './motion.jsx'
import { banners } from '../data.js'

function Banner({ img, alt, title, text, delay }) {
  return (
    <Reveal className="banner hover-zoom" delay={delay}>
      <PhotoReveal src={img} alt={alt} delay={delay + 0.1} />
      <div className="banner-body">
        <h3>{title}</h3>
        <p>{text}</p>
        <a href="#" className="btn btn-dark btn-sm">Shop Now</a>
      </div>
    </Reveal>
  )
}

export default function Banners() {
  return (
    <section className="section">
      <div className="container">
        <div className="banners">
          <Banner
            img={banners.home}
            alt="Airy cream living room with rattan mirrors and boucle pouf"
            title={<>Create a More<br />Inviting Home</>}
            text="Save up to 30% on selected home decor."
            delay={0}
          />
          <Banner
            img={banners.light}
            alt="Matte pendant lamp glowing against a pale wall"
            title={<>Modern Lighting<br />Collection</>}
            text="Save up to 20% on premium lighting."
            delay={0.12}
          />
        </div>

        <Reveal className="wide-banner hover-zoom">
          <div className="photo">
            <img
              src={banners.space}
              alt="Warm living room with low wood coffee table, leather ottomans and brass floor lamp"
              loading="lazy"
            />
          </div>
          <div className="wide-banner-body">
            <h2>Transform<br />Your Living Space</h2>
            <p>Elevate your home with thoughtfully designed decor, furniture, and accents for a more inviting space.</p>
            <a href="#" className="btn btn-dark">Shop Now</a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
