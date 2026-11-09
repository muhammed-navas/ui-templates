import { SplitHeading, Reveal } from './motion.jsx'
import { img } from '../data.js'

export default function GlowClub() {
  return (
    <section className="club">
      <img className="club__bg" src={img('club-bg')} alt="" loading="lazy" />
      <div className="club__veil" />
      <Reveal className="club__card glass glass--warm" y={60}>
        <SplitHeading className="h2 club__title" text="Join the Glow Club" />
        <div className="club__media">
          <img src={img('club-card')} alt="Hand holding a jar of skincare cream" loading="lazy" />
          <a href="#shop" className="btn btn--white club__btn">Shop The Collection</a>
        </div>
        <p>Get expert skincare tips, supplement education, exclusive offers, helpful wellness insights, and early access to exciting new product launches and updates.</p>
      </Reveal>
    </section>
  )
}
