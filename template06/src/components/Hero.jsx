import { IMG } from '../data.js'
import SearchBar from './SearchBar.jsx'

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__bg" aria-hidden="true">
        <img src={IMG.clouds} alt="" fetchpriority="high" />
      </div>

      <div className="hero__content">
        <h1 className="hero__title">
          <span className="line">
            <span>Smart Flight Finder</span>
          </span>
        </h1>
        <p className="hero__sub fade-up" style={{ '--d': '.35s' }}>
          Discover a smarter way to fly — easy booking, reliable service, and a journey
          <br /> designed around your comfort.
        </p>
      </div>

      <div className="hero__stage">
        <div className="hero__plane" aria-hidden="true">
          <img src={IMG.plane} alt="" />
        </div>
        <div className="hero__search fade-up" style={{ '--d': '.9s' }}>
          <SearchBar />
        </div>
      </div>
    </section>
  )
}
