import { Logo } from './icons.jsx'
import { Reveal } from './motion.jsx'

export default function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="container">
        <Reveal className="footer__card" y={32}>
          <div className="footer__top">
            <div className="footer__brand">
              <Logo />
              <p>
                Craiteria makes air travel effortless. Compare
                <br /> 450+ airlines, charter private jets, and manage
                <br /> every trip in one place.
              </p>
            </div>
            <div className="footer__cols">
              <div>
                <span className="footer__label">Pages</span>
                <a href="#top">Home</a>
                <a href="#search">Book a Flight</a>
                <a href="#destinations">Destinations</a>
                <a href="#offers">Deals</a>
                <a href="#pricing">Memberships</a>
                <a href="#faq">FAQ</a>
              </div>
              <div>
                <span className="footer__label">Contact Info</span>
                <a href="tel:3035550105">(303) 555-0105</a>
                <a href="tel:3035550105">(303) 555-0105</a>
                <a href="mailto:bookings@example.com">bookings@example.com</a>
                <span>3517 W. Gray St. Utica,</span>
              </div>
            </div>
          </div>
          <div className="footer__bottom">
            <span>© 2026 Craiteria. All rights reserved</span>
            <div>
              <a href="#top">Privacy Policy</a>
              <a href="#top">Terms &amp; Conditions</a>
            </div>
          </div>
        </Reveal>
      </div>
      <Reveal className="footer__word" y={80} aria-hidden="true">
        Craiteria
      </Reveal>
    </footer>
  )
}
