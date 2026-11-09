import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Reveal, Eyebrow, CountUp, ease, stagger, item } from './Motion.jsx'
import { Check, I, Sparkle } from './Icons.jsx'

/* ---------- Mock 1: Lead management ---------- */
const leads = [
  { name: 'Lacrima Inc.', who: 'Mike Skywalker', role: 'Marketing Director', tag: 'High', amt: '$24.5K', ago: '5h ago', c: '#4b7cf3', shape: 'half' },
  { name: 'Nova Labs', who: 'Daniel Carter', role: 'Sales Manager', tag: 'Medium', amt: '$18.4K', ago: '5h ago', c: '#a855f7', shape: 'bolt' },
  { name: 'Orbit Co.', who: 'Sara Linden', role: 'Head of Growth', tag: 'Low', amt: '$9.2K', ago: '1d ago', c: '#10b981', shape: 'ring' },
]

function LeadIcon({ shape, c }) {
  if (shape === 'half')
    return (
      <svg width="18" height="18" viewBox="0 0 20 20"><circle cx="10" cy="10" r="8" fill="none" stroke={c} strokeWidth="2.4" /><path d="M10 2a8 8 0 0 1 0 16z" fill={c} /></svg>
    )
  if (shape === 'bolt')
    return (
      <svg width="18" height="18" viewBox="0 0 20 20"><path d="M6 3h5L8 9h5l-6 8 2-6H5z" fill={c} /></svg>
    )
  return (
    <svg width="18" height="18" viewBox="0 0 20 20"><circle cx="10" cy="10" r="7" fill="none" stroke={c} strokeWidth="3" /></svg>
  )
}

function LeadMock() {
  return (
    <div className="mock mock--leads">
      <div className="stats">
        {[
          { ic: I.users, l: 'Total Leads', v: <CountUp to={128} /> },
          { ic: I.rate, l: 'Conv. rate', v: <CountUp to={12.5} decimals={1} suffix="%" /> },
          { ic: I.revenue, l: 'Revenue', v: <CountUp to={15204} prefix="$" /> },
        ].map((s) => (
          <div className="stat" key={s.l}>
            <div className="stat__l">
              <span className="stat__ic">{s.ic}</span>
              {s.l}
            </div>
            <div className="stat__v">
              {s.v}
              <em>+8%</em>
            </div>
          </div>
        ))}
      </div>
      <div className="panel">
        <div className="panel__head">
          <span className="stat__ic">{I.inbox}</span>
          <b>Lead Inbox</b>
          <span className="panel__more">{I.dots}</span>
        </div>
        <motion.div className="leadlist" variants={stagger(0.12, 0.3)} initial="hidden" whileInView="show" viewport={{ once: true }}>
          {leads.map((l) => (
            <motion.div variants={item} className="lead" key={l.name}>
              <span className="lead__logo">
                <LeadIcon shape={l.shape} c={l.c} />
              </span>
              <div className="lead__main">
                <div className="lead__name">
                  {l.name} <span className={`tag tag--${l.tag.toLowerCase()}`}>{l.tag}</span>
                </div>
                <small>
                  {l.who} • {l.role}
                </small>
              </div>
              <div className="lead__amt">
                <b>{l.amt}</b>
                <small>
                  {I.clock} {l.ago}
                </small>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}

/* ---------- Mock 2: Pipeline chart ---------- */
const stages = ['New', 'Qualified', 'Proposal', 'Negotiation', 'Won']
const bars = [
  { x: 0.3, w: 0.38 },
  { x: 0.62, w: 0.5 },
  { x: 0.18, w: 0.3 },
  { x: 0.4, w: 0.42, hot: true },
  { x: 0.08, w: 0.3 },
  { x: 0.58, w: 0.24 },
  { x: 0.45, w: 0.5 },
]

function PipelineMock() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-15% 0px' })
  const [tab, setTab] = useState('New')
  return (
    <div className="mock mock--pipe" ref={ref}>
      <div className="pipe__head">
        <span className="stat__ic">{I.chart}</span>
        <b>Sales Overview</b>
        <span className="pipe__date">
          {I.cal} August 2026 {I.chev}
        </span>
        <span className="pipe__filter">{I.filter}</span>
      </div>
      <div className="pipe__tabs">
        {stages.map((s) => (
          <button key={s} className={tab === s ? 'is-on' : ''} onClick={() => setTab(s)}>
            {tab === s && <motion.span layoutId="pipe-tab" className="pipe__tabbg" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
            <span>{s}</span>
          </button>
        ))}
      </div>
      <div className="pipe__chart">
        <div className="pipe__y">
          {['8K', '6K', '4K', '2K', '0'].map((y) => (
            <span key={y}>{y}</span>
          ))}
        </div>
        <div className="pipe__plot">
          {bars.map((b, i) => (
            <motion.div
              key={`${tab}-${i}`}
              className={`pipe__bar ${b.hot ? 'is-hot' : ''}`}
              style={{ left: `${(b.x * 100) / 1.2}%`, top: `${8 + i * 12.5}%` }}
              initial={{ width: 0, opacity: 0 }}
              animate={inView ? { width: `${(b.w * 100) / 1.3}%`, opacity: 1 } : {}}
              transition={{ duration: 1, delay: 0.1 + i * 0.07, ease }}
            >
              {b.hot && <span className="pipe__dot" />}
            </motion.div>
          ))}
          <motion.div
            className="pipe__tip"
            initial={{ opacity: 0, y: 10, scale: 0.92 }}
            animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{ delay: 1.1, duration: 0.6, ease }}
          >
            <small>Aug 17, 2026</small>
            <b>$3,952</b>
            <span>12 deals</span>
          </motion.div>
          <div className="pipe__line" />
        </div>
      </div>
    </div>
  )
}

/* ---------- Mock 3: AI insights ---------- */
function InsightMock() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-15% 0px' })
  return (
    <div className="mock mock--ai" ref={ref}>
      <div className="ai__card">
        <div className="ai__head">
          <span className="ai__spark">
            <Sparkle size={13} />
          </span>
          <b>Flowa AI</b>
          <span className="ai__badge">
            <span className="ai__pulse" />
            Analyzing
          </span>
        </div>
        <div className="ai__progress">
          <div className="ai__row">
            <i>Analyzing your sales activity...</i>
            <b>{inView ? <CountUp to={92} suffix="%" /> : '0%'}</b>
          </div>
          <div className="ai__track">
            <motion.div className="ai__fill" initial={{ width: 0 }} animate={inView ? { width: '92%' } : {}} transition={{ duration: 1.8, ease }} />
          </div>
          <div className="ai__metrics">
            <div>
              <span className="mic mic--blue">{I.db}</span>
              <p>
                <b>12 deals</b>
                <small>analyzed</small>
              </p>
            </div>
            <div>
              <span className="mic mic--purple">{I.pulse}</span>
              <p>
                <b>48 activities</b>
                <small>reviewed</small>
              </p>
            </div>
            <div>
              <span className="mic mic--green">{I.bulb}</span>
              <p>
                <b>3 insights</b>
                <small>found</small>
              </p>
            </div>
          </div>
        </div>
        <p className="ai__sub">3 actions worth taking</p>
        <motion.div variants={stagger(0.15, 0.8)} initial="hidden" animate={inView ? 'show' : 'hidden'} className="ai__list">
          <motion.div variants={item} className="ai__item">
            <span className="mic mic--red">{I.warn}</span>
            <div>
              <b className="red">Deal at risk</b>
              <small>
                Bellfi Inc. <span className="sep" /> No activity for 8 days
              </small>
            </div>
            <span className="ai__chev">{I.chevUp}</span>
          </motion.div>
          <motion.div variants={item} className="ai__item">
            <span className="mic mic--green">{I.trend}</span>
            <div>
              <b className="green">Deal at risk</b>
              <small>
                Minerva Labs <span className="sep" /> Engagement increased 42%
              </small>
            </div>
            <span className="ai__chev">{I.chevUp}</span>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}

const features = [
  {
    title: 'Smart Lead Management',
    text: 'Keep every prospect organized, prioritized, and ready for the next conversation with clear insights, timely follow-ups, and all the right information in one place.',
    points: ['Centralize every lead', 'Prioritize high-value prospects', 'Track every interaction'],
    mock: <LeadMock />,
  },
  {
    title: 'Sales Pipeline',
    text: 'Get a clear view of every opportunity, track each deal with confidence, and know exactly where it stands at every stage of your sales pipeline.',
    points: ['Track every deal', 'Spot pipeline gaps', 'Forecast revenue faster'],
    mock: <PipelineMock />,
    reverse: true,
  },
  {
    title: 'AI Sales Insights',
    text: 'Turn your CRM data into clear, actionable recommendations that help your team identify opportunities, prioritize what matters, and take the right action at the right time.',
    points: ['Surface risky deals', 'Recommend next actions', 'Uncover sales opportunities'],
    mock: <InsightMock />,
  },
]

export default function Features() {
  return (
    <section className="section features" id="features">
      <div className="container">
        <div className="center-head">
          <Reveal>
            <Eyebrow>Powerful AI features</Eyebrow>
          </Reveal>
          <Reveal as="h2" delay={0.05} className="h2">
            Everything Your Sales Team
            <br />
            Needs to Close More Deals
          </Reveal>
          <Reveal as="p" delay={0.1} className="muted">
            Manage leads, track opportunities, and turn every sales activity
            <br className="br-desk" /> into meaningful progress from one powerful CRM.
          </Reveal>
        </div>

        <div className="features__list">
          {features.map((f) => (
            <Reveal key={f.title} className={`fcard ${f.reverse ? 'fcard--rev' : ''}`} y={50}>
              <div className="fcard__text">
                <h3 className="h3">{f.title}</h3>
                <p className="muted">{f.text}</p>
                <ul className="checks">
                  {f.points.map((p) => (
                    <li key={p}>
                      <Check />
                      {p}
                    </li>
                  ))}
                </ul>
                <a href="#pricing" className="btn btn--blue">
                  Learn More
                </a>
              </div>
              <div className="fcard__visual">{f.mock}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
