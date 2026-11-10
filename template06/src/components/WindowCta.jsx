import { useRef } from 'react'
import { IMG } from '../data.js'
import { Arrow } from './icons.jsx'
import { useInView } from './motion.jsx'

/** Airplane window built in CSS — the shade lifts when it scrolls into view. */
export default function WindowCta() {
  const ref = useRef(null)
  const open = useInView(ref, { threshold: 0.45 })

  return (
    <section className="wincta" aria-label="Lift your flights to new heights">
      <div ref={ref} className={`win ${open ? 'is-open' : ''}`}>
        <div className="win__bezel">
          <div className="win__frame">
            <div className="win__pane">
              <img className="win__sky" src={IMG.clouds} alt="" aria-hidden="true" />
              <div className="win__text">
                <small>Powered by Craiteria</small>
                <h2>
                  Lift your flights to
                  <br /> new heights
                </h2>
                <a href="#search" className="pill pill--glass win__btn">
                  <Arrow size={11} /> Find a flight
                </a>
              </div>
            </div>
            <span className="win__shade" aria-hidden="true">
              <i />
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
