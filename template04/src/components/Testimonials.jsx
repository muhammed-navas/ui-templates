import { Reveal, Eyebrow } from './Motion.jsx'

const row1 = [
  { q: 'It’s made our daily workflow noticeably faster, simpler, and more efficient.', n: 'Jack D. Atlas', r: 'CEO at Nier Automation Tech', a: 2 },
  { q: 'We can get more done in less time, without constantly switching between tools.', n: 'Arya Nicolson', r: 'Project Manager at Bobba Inc.', a: 1 },
  { q: 'The experience is simple and intuitive, even for our less technical team members.', n: 'Rebecca Maxfield', r: 'VP of Sales at Foodie Food', a: 3 },
  { q: 'It gives us the flexibility we need while keeping everything easy to manage.', n: 'Billy Brown', r: 'Head of Marketing at Lumen', a: 4 },
  { q: 'Easy to use, and has quickly become a core part of our daily work.', n: 'Nora Marshall', r: 'Founder at Ambala Tech', a: 5 },
]
const row2 = [
  { q: 'Our team adopted it quickly, and the impact was noticeable almost immediately.', n: 'Vonzy Antares', r: 'Account Executive at JKL Inc.', a: 7 },
  { q: 'It has helped us stay organized and keep important tasks moving forward.', n: 'Bruno Macuigano', r: 'Product Manager at GG Gaming', a: 6 },
  { q: 'Everything we need is right where we expect it, making work feel effortless.', n: 'Joss Quinnton', r: 'Sales Director at Monolit Corp.', a: 8 },
  { q: 'A thoughtfully designed product that genuinely makes our everyday work easier.', n: 'Natalie Elric', r: 'Operations Manager at Hankee', a: 9 },
  { q: 'Forecasting used to take a day. Now it’s a glance at the dashboard.', n: 'Leo Hartmann', r: 'RevOps Lead at Stackline', a: 10 },
]

function Card({ t }) {
  return (
    <figure className="tcard">
      <blockquote>“{t.q}”</blockquote>
      <figcaption>
        <img src={`/images/avatars/a${t.a}.jpg`} alt="" loading="lazy" width="40" height="40" />
        <div>
          <b>{t.n}</b>
          <small>{t.r}</small>
        </div>
      </figcaption>
    </figure>
  )
}

function Row({ items, reverse }) {
  const list = [...items, ...items]
  return (
    <div className={`marquee ${reverse ? 'marquee--rev' : ''}`}>
      <div className="marquee__track">
        {list.map((t, i) => (
          <Card key={i} t={t} />
        ))}
      </div>
    </div>
  )
}

export default function Testimonials() {
  return (
    <section className="section testimonials">
      <div className="container">
        <div className="center-head">
          <Reveal>
            <Eyebrow>Testimonials</Eyebrow>
          </Reveal>
          <Reveal as="h2" delay={0.05} className="h2">
            Loved by Teams That Sell Smarter
          </Reveal>
          <Reveal as="p" delay={0.1} className="muted">
            See how sales teams use our CRM to simplify their workflow, stay focused, and close more deals.
          </Reveal>
        </div>
      </div>
      <Reveal className="marquees" delay={0.15}>
        <Row items={row1} />
        <Row items={row2} reverse />
      </Reveal>
    </section>
  )
}
