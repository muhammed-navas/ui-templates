import { motion } from 'framer-motion'
import { LineChart, Gauge } from './Charts'
import { Chevron, Spark, Plus, Calendar, Building, Sun, Fan, Bolt, Battery, Sensor, Bell, Gauge as GaugeIcon } from './icons'
import { Reveal, SplitText, WordReveal, ease } from './motion'

function BCard({ blue, title, text, children, i }) {
  return (
    <motion.article
      className={`bcard ${blue ? 'is-blue' : ''}`}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 1.1, ease, delay: (i % 2) * 0.12 }}
    >
      <div className="bcard-visual">{children}</div>
      <h3>{title}</h3>
      <p>{text}</p>
    </motion.article>
  )
}

function AnalyticsVisual() {
  return (
    <div className="wcard" style={{ padding: 22, height: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <span style={{ color: '#4c72a5', fontSize: 14 }}>Energy Consumption Trend (kWh)</span>
        <span className="chip">
          Last 30 Days <Chevron size={12} dir="down" />
        </span>
      </div>
      <LineChart
        height={330}
        labels={['Jan', 'Mar', 'Apr', 'May', 'Jun', 'July', 'Aug', 'Sep']}
        points={[2, 10, 28, 58, 64, 44, 30, 46, 72, 70, 50, 62, 82, 74, 52, 76, 92]}
        tooltip={{ index: 12, title: 'Energy Usage (kWh)', value: '1,280 kWh' }}
      />
    </div>
  )
}

function InsightsVisual() {
  const rows = [
    { name: 'HVAC System', tag: 'High', w: '78%' },
    { name: 'Lighting Network', tag: 'Medium', w: '54%' },
  ]
  return (
    <div style={{ position: 'relative', height: '100%' }}>
      <div className="wcard" style={{ padding: 18, marginRight: 90 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: '#4c72a5' }}>
          AI Insight Panel Layout
          <span className="tag" style={{ background: '#dfe9f7', color: '#3f6194', padding: '4px 10px', fontSize: 11 }}>
            High Efficiency Gain
          </span>
        </div>
        <div style={{ display: 'flex', gap: 30, marginTop: 10, fontSize: 13 }}>
          <span>
            <span style={{ color: '#9aa7b8' }}>Facility:</span> Downtown HQ
          </span>
          <span>
            <span style={{ color: '#9aa7b8' }}>Analysis Period:</span> Last 30 Days
          </span>
        </div>
      </div>
      {rows.map((r, i) => (
        <motion.div
          key={r.name}
          className="wcard"
          style={{ padding: 18, marginTop: 12, marginRight: 90, display: 'flex', alignItems: 'center', gap: 14 }}
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease, delay: 0.3 + i * 0.15 }}
        >
          <span style={{ width: 40, height: 40, borderRadius: '50%', background: 'linear-gradient(135deg,#c9d7ea,#7d9cc6)', display: 'grid', placeItems: 'center', color: '#fff' }}>
            {i === 0 ? <Fan /> : <Bolt />}
          </span>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 17, letterSpacing: '-0.03em', color: '#1b2a42' }}>{r.name}</div>
            <div style={{ height: 6, borderRadius: 6, background: '#eef2f7', marginTop: 10, overflow: 'hidden' }}>
              <motion.div
                style={{ height: '100%', background: 'linear-gradient(90deg,#5b82b4,#a9c1e0)', borderRadius: 6 }}
                initial={{ width: 0 }}
                whileInView={{ width: r.w }}
                viewport={{ once: true }}
                transition={{ duration: 1.4, ease, delay: 0.6 + i * 0.2 }}
              />
            </div>
          </div>
          <span className="tag" style={{ background: i ? '#fdf1dc' : '#e2f4e6', color: i ? '#b07a1c' : '#2f8a48', padding: '4px 10px', fontSize: 11 }}>
            {r.tag}
          </span>
        </motion.div>
      ))}
      <motion.div
        className="wcard"
        style={{ position: 'absolute', right: 0, top: 50, width: 230, padding: 18, boxShadow: '0 30px 60px -20px rgba(36,66,110,.35)' }}
        initial={{ opacity: 0, y: 30, rotate: 3 }}
        whileInView={{ opacity: 1, y: 0, rotate: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease, delay: 0.5 }}
      >
        <div style={{ fontSize: 12, color: '#4c72a5', marginBottom: 10 }}>Energy Efficiency Score</div>
        <Gauge value={87} size={190} sub="AI Optimized" hatch={false} />
        <div style={{ display: 'flex', gap: 14, fontSize: 10, color: '#9aa7b8', marginTop: 12 }}>
          <span>● Detected</span>
          <span>● In Progress</span>
        </div>
      </motion.div>
    </div>
  )
}

function MappingVisual() {
  const tags = [
    { t: 'Solar Panels', c: '#7c5ed8', x: -150, y: -70 },
    { t: 'HVAC System', c: '#7d9fd6', x: -120, y: -10 },
    { t: 'Lighting', c: '#4fb46a', x: -140, y: 50 },
    { t: 'Grid Connection', c: '#e07a7a', x: -110, y: 110 },
    { t: 'Live', c: '#fff', x: 90, y: -110, dark: true },
    { t: 'Optimized', c: '#fff', x: 150, y: -60, dark: true },
    { t: 'Alert', c: '#fff', x: 130, y: 10, dark: true },
    { t: 'Battery', c: '#fff', x: 150, y: 70, dark: true },
  ]
  const nodes = [
    { ic: <Sun />, x: -220, y: -150 },
    { ic: <Sensor />, x: 40, y: -190 },
    { ic: <Building />, x: 230, y: -160 },
    { ic: <Bell />, x: 250, y: -40 },
    { ic: <GaugeIcon />, x: -240, y: 30 },
    { ic: <Battery />, x: -200, y: 170 },
    { ic: <Bolt />, x: 240, y: 150 },
  ]
  return (
    <div style={{ position: 'relative', height: '100%', minHeight: 380, overflow: 'hidden' }}>
      <svg width="100%" height="100%" style={{ position: 'absolute', inset: 0 }} viewBox="-300 -230 600 460" preserveAspectRatio="xMidYMid meet">
        {nodes.map((n, i) => (
          <motion.path
            key={i}
            d={`M0 0 L${n.x * 0.5} 0 L${n.x * 0.5} ${n.y} L${n.x} ${n.y}`}
            fill="none"
            stroke="#b9c8dc"
            strokeDasharray="3 5"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, delay: 0.2 + i * 0.1, ease }}
          />
        ))}
      </svg>
      <div style={{ position: 'absolute', left: '50%', top: '50%' }}>
        {nodes.map((n, i) => (
          <motion.span
            key={i}
            className="wcard"
            style={{ position: 'absolute', left: n.x * 0.82, top: n.y * 0.82, width: 34, height: 34, margin: '-17px 0 0 -17px', display: 'grid', placeItems: 'center', color: '#5b82b4', borderRadius: 10 }}
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.8 + i * 0.07, ease }}
          >
            {n.ic}
          </motion.span>
        ))}
        {tags.map((t, i) => (
          <motion.span
            key={t.t}
            className="tag"
            style={{
              position: 'absolute',
              left: t.x * 0.82,
              top: t.y * 0.82,
              transform: 'translate(-50%,-50%)',
              background: t.dark ? '#fff' : t.c,
              color: t.dark ? '#1b2a42' : '#fff',
              border: t.dark ? '1px solid #e4ebf3' : 0,
              boxShadow: '0 6px 16px -8px rgba(20,35,58,.3)',
              whiteSpace: 'nowrap',
            }}
            initial={{ opacity: 0, x: '-50%', y: '-30%' }}
            whileInView={{ opacity: 1, x: '-50%', y: '-50%' }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5 + i * 0.06, ease }}
          >
            {t.t}
          </motion.span>
        ))}
        <motion.div
          className="int-core"
          style={{ width: 84, height: 84, margin: '-42px 0 0 -42px', left: 0, top: 0 }}
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Spark size={40} />
        </motion.div>
      </div>
    </div>
  )
}

function ReportingVisual() {
  const fields = [
    ['Location', <span key="l" style={{ display: 'flex', alignItems: 'center', gap: 8 }}><span style={{ width: 22, height: 22, borderRadius: 6, background: '#5b82b4', color: '#fff', display: 'grid', placeItems: 'center' }}><Building width={12} height={12} /></span>HQ Building</span>],
    ['Energy Type', <span key="e" className="tag" style={{ background: '#e6eef8', color: '#4c72a5', padding: '4px 10px', fontSize: 12 }}>Electricity</span>],
    ['Date Range', <span key="d" style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>Last 30 Days <Calendar /></span>],
  ]
  return (
    <div style={{ position: 'relative', height: '100%', minHeight: 380 }}>
      {/* blurred table behind */}
      <div className="wcard" style={{ position: 'absolute', inset: '0 40% 0 0', padding: 18, opacity: 0.55, filter: 'blur(1.2px)' }}>
        <div style={{ fontSize: 12, color: '#9aa7b8', marginBottom: 16 }}>Report</div>
        {['Reporter Name', 'Phone Number', 'Status', 'Lead Name', 'Industry', 'Extended Info'].map((r, i) => (
          <div key={r} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: '#9aa7b8', padding: '12px 0', borderBottom: '1px solid #f0f4f9' }}>
            <span>{r}</span>
            <span style={{ width: 70, height: 8, background: '#e9eff6', borderRadius: 4, opacity: 1 - i * 0.12 }} />
          </div>
        ))}
      </div>
      <motion.div
        className="wcard"
        style={{ position: 'absolute', right: 0, top: 10, width: '68%', padding: 20, boxShadow: '0 30px 60px -20px rgba(36,66,110,.3)' }}
        initial={{ opacity: 0, x: 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease, delay: 0.3 }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
          <span style={{ color: '#4c72a5', fontSize: 14 }}>Report Filter Panel</span>
          <span className="chip">Reset Filter</span>
        </div>
        {fields.map(([k, v], i) => (
          <motion.div
            key={k}
            style={{ display: 'grid', gridTemplateColumns: '90px 1fr', alignItems: 'center', gap: 10, marginBottom: 12, fontSize: 13 }}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 + i * 0.1, ease }}
          >
            <span style={{ color: '#7d8ba0' }}>{k}</span>
            <span className="chip" style={{ justifyContent: 'space-between', padding: '9px 12px' }}>
              {v} {i < 2 && <Chevron size={12} />}
            </span>
          </motion.div>
        ))}
        <span className="chip" style={{ marginTop: 4 }}>
          <Plus size={12} /> Add Filter
        </span>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 14, marginTop: 20, fontSize: 13 }}>
          <span style={{ color: '#9aa7b8', padding: '8px 4px' }}>Cancel</span>
          <span style={{ background: '#5b82b4', color: '#fff', padding: '8px 18px', borderRadius: 8 }}>Apply</span>
        </div>
      </motion.div>
    </div>
  )
}

export default function Features() {
  return (
    <section className="section" id="solutions" style={{ paddingTop: 40 }}>
      <div className="container">
        <div className="section-head">
          <Reveal>
            <span className="eyebrow">Core Features</span>
          </Reveal>
          <SplitText as="h2" className="h-section" text={['Solutions That', 'Power Smarter Energy']} />
          <WordReveal className="lead" delay={0.3}>
            Explore the core capabilities that help enterprises monitor, optimize, and reduce energy consumption at scale.
          </WordReveal>
        </div>

        <div className="bento">
          <BCard
            i={0}
            blue
            title="Advanced Energy Analytics Dashboard"
            text="Transform energy data into insights that drive action. Use reporting features, conduct trend analyses, and make performance predictions to enhance decisions."
          >
            <AnalyticsVisual />
          </BCard>
          <BCard
            i={1}
            title="AI Optimization & Insights"
            text="Effortlessly identify inefficiencies in your operations and benefit from AI-driven suggestions designed to minimize peak load and enhance energy efficiency."
          >
            <InsightsVisual />
          </BCard>
          <BCard
            i={2}
            title="Smart Energy Infrastructure Mapping"
            text="Visualize energy flow in your facilities with smart mapping and asset monitoring. This enhances efficiency and offers real-time insights into energy usage."
          >
            <MappingVisual />
          </BCard>
          <BCard
            i={3}
            title="Automated Reporting & Forecasting"
            text="Create comprehensive sustainability reports, predict energy expenses, and monitor carbon reduction efforts using advanced AI-driven insights that automate the entire process."
          >
            <ReportingVisual />
          </BCard>
        </div>
      </div>
    </section>
  )
}
