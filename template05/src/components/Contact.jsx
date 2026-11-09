import { useState } from 'react'
import Blob from './Blob.jsx'
import { Icon } from './icons.jsx'
import { Reveal, SplitText } from './motion.jsx'

const topics = ['Sizing help', 'My order', 'Returns', 'Just saying hi']

export default function Contact() {
  const [topic, setTopic] = useState(topics[0])
  const [sent, setSent] = useState(false)

  const submit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <section className="section section--tint" id="contact">
      <div className="container contact">
        <div className="contact__info">
          <SplitText text="Questions? Just ask." />
          <Reveal as="p" delay={0.15}>
            Maya and Tom answer every message themselves, usually within a few hours — sometimes from the
            school pickup line.
          </Reveal>

          <Reveal as="ul" className="contact__list" delay={0.25}>
            <li><span className="ci ci--mint"><Icon.mail width="18" height="18" /></span> hello@bloop.kids</li>
            <li><span className="ci ci--coral"><Icon.phone width="18" height="18" /></span> +1 (555) 012-3456</li>
            <li><span className="ci ci--yellow"><Icon.pin width="18" height="18" /></span> 21 Puddle Lane, Portland, OR</li>
          </Reveal>

          <Reveal className="contact__blobs" delay={0.35}>
            <Blob color="mint" face="curious" size={110} track />
            <Blob color="yellow" face="surprised" size={80} track />
          </Reveal>
        </div>

        <Reveal as="form" className="card form" onSubmit={submit} delay={0.1}>
          {sent ? (
            <div className="form__done">
              <Blob color="coral" face="wink" size={120} />
              <h3>Got it, thanks!</h3>
              <p>We’ll reply to your inbox soon.</p>
              <button type="button" className="link" onClick={() => setSent(false)}>Send another</button>
            </div>
          ) : (
            <>
              <fieldset>
                <legend>What’s it about?</legend>
                <div className="chips">
                  {topics.map((t) => (
                    <button type="button" key={t} className={`chip ${topic === t ? 'is-active' : ''}`} onClick={() => setTopic(t)}>
                      {t}
                    </button>
                  ))}
                </div>
              </fieldset>
              <div className="form__row">
                <label>
                  <span>Your name</span>
                  <input required placeholder="Alex Parker" />
                </label>
                <label>
                  <span>Email</span>
                  <input required type="email" placeholder="you@email.com" />
                </label>
              </div>
              <label>
                <span>Message</span>
                <textarea required rows="4" placeholder="My kid is 112cm and between sizes…" />
              </label>
              <button className="btn btn--dark btn--block" type="submit">
                Send message <Icon.arrow width="18" height="18" />
              </button>
            </>
          )}
        </Reveal>
      </div>
    </section>
  )
}
