import { IMG } from '../data.js'
import { Reveal } from './motion.jsx'

export default function Promos() {
  return (
    <section className="section promos-wrap" aria-label="Flight deals">
      <div className="container promos">
        <Reveal className="promo promo--student" y={40}>
          <img className="promo__bg" src={IMG.student} alt="" loading="lazy" />
          <div className="promo__body promo__body--right">
            <h3>
              <em className="serif">Exclusive</em>
              <br /> Student Flight
              <br /> <em className="serif serif--italic">Discounts!</em>
            </h3>
            <a href="#search" className="pill">
              Book Student Flight
            </a>
          </div>
        </Reveal>

        <Reveal className="promo promo--smooth" delay={0.1} y={40}>
          <img className="promo__bg" src={IMG.wing} alt="" loading="lazy" />
          <span className="birds" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <div className="promo__body">
            <h3>
              <em className="serif serif--italic">Smooth</em> Flights
              <br /> Smart <em className="serif serif--italic">Choices</em>
            </h3>
            <a href="#destinations" className="pill pill--glass">
              Endless Destinations
            </a>
          </div>
        </Reveal>

        <Reveal className="promo promo--dream" delay={0.18} y={40}>
          <img className="promo__clouds" src={IMG.clouds} alt="" loading="lazy" />
          <div className="promo__body promo__body--top">
            <h3>
              Fly To Your Dream
              <br /> <em className="serif serif--italic">Destination</em>
            </h3>
            <p>Discover exclusive deals and hassle-free booking for every journey.</p>
          </div>

          <div className="deal" aria-label="Best deal, 65% off">
            <small>BEST DEAL</small>
            <strong>65%</strong>
            <small>OFF</small>
          </div>

          <img className="promo__plane" src={IMG.plane} alt="" aria-hidden="true" />
          <svg className="promo__pin" viewBox="0 0 120 160" aria-hidden="true">
            <defs>
              <radialGradient id="pin-g" cx="35%" cy="30%" r="75%">
                <stop offset="0" stopColor="#ff8a7a" />
                <stop offset=".55" stopColor="#e0322b" />
                <stop offset="1" stopColor="#9c1410" />
              </radialGradient>
            </defs>
            <path d="M60 4C30 4 8 26 8 55c0 38 52 98 52 98s52-60 52-98C112 26 90 4 60 4z" fill="url(#pin-g)" />
            <circle cx="60" cy="54" r="20" fill="#7d0f0b" opacity=".55" />
            <ellipse cx="44" cy="30" rx="14" ry="8" fill="#fff" opacity=".25" transform="rotate(-30 44 30)" />
          </svg>

          <a href="#offers" className="pill promo__cta">
            Explore Deals
          </a>
        </Reveal>
      </div>
    </section>
  )
}
