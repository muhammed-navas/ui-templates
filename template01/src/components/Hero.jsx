import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { LineChart, Gauge } from './Charts'
import { ArrowUpRight, Chevron, Dots, Plus, Spark, Bolt, Sensor, Leaf, Report, Cog, Grid } from './icons'
import { Counter, SplitText, ease } from './motion'
function DashboardMock() {
  const side = [
    { icon: <Grid />, label: 'Overview', active: true },
    { icon: <Bolt />, label: 'Energy Usage' },
    { icon: <Sensor />, label: 'AI Insights' },
    { icon: <Leaf />, label: 'Carbon Impact' },
    { icon: <Report />, label: 'Reports' },
    { icon: <Cog />, label: 'Settings' },
  ]
  const favs = [
    ['Primor Project', '#f08a6c'],
    ['Sulivan Project', '#7fd1b9'],
    ['Trustworth Project', '#9cc2f0'],
  ]
  return (
    <div className="dash">
      <aside className="dash-side">
        <div className="dash-dots">
          <i style={{ background: '#ff5f57' }} />
          <i style={{ background: '#febc2e' }} />
          <i style={{ background: '#28c840' }} />
        </div>
        <div className="dash-brand">
          <span className="logo">
            <Spark size={14} />
          </span>
          Optivolt AI <Chevron size={12} dir="down" />
        </div>
        <div className="dash-label">Main Menu</div>
        {side.map((s, i) => (
          <motion.div
            key={s.label}
            className={`dash-item ${s.active ? 'active' : ''}`}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.6 + i * 0.07, duration: 0.6, ease }}
          >
            {s.icon}
            {s.label}
          </motion.div>
        ))}
        <div className="dash-label" style={{ display: 'flex', justifyContent: 'space-between', marginTop: 18 }}>
          Favorites <Plus size={12} />
        </div>
        {favs.map(([f, c], i) => (
          <div key={f} className="dash-item" style={{ opacity: 1 - i * 0.28 }}>
            <span className="sq" style={{ background: c }} />
            {f}
          </div>
        ))}
      </aside>

      <div className="dash-main">
        <div className="dash-top">
          <span>Dashboard</span>
          <span className="dash-new">
            <Plus size={12} /> New
          </span>
        </div>
        <div className="dash-welcome">
          <h4>Welcome Back, Saleh Ahmad!</h4>
          <span className="chip">
            Monthly <Chevron size={12} dir="down" />
          </span>
        </div>

        <div className="kpis">
          {[
            { t: 'Total Energy Used', v: <Counter to={1245} suffix=" kWh" />, s: '+4% from last week', p: true },
            { t: 'Energy Cost Saved', v: <Counter to={3240} prefix="$" />, s: '12% optimized' },
            { t: 'Carbon Emissions Reduced', v: <><Counter to={2.4} decimals={1} /> tons CO₂</>, s: 'This month' },
            { t: 'Efficiency Score', v: <Counter to={87} suffix="%" />, s: 'AI optimized' },
          ].map((k, i) => (
            <motion.div
              key={k.t}
              className={`kpi ${k.p ? 'primary' : ''}`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.7 + i * 0.1, duration: 0.8, ease }}
            >
              <div className="kpi-head">
                {k.t} <Dots size={12} />
              </div>
              <strong>{k.v}</strong>
              <small>{k.s}</small>
            </motion.div>
          ))}
        </div>

        <div className="dash-charts">
          <div className="panel">
            <div className="panel-head">
              Energy Consumption Trend
              <span className="chip">
                Total Product Insights <Chevron size={12} dir="down" />
              </span>
            </div>
            <LineChart
              height={200}
              points={[12, 30, 62, 88, 70, 40, 48, 80, 66, 52, 84, 90]}
              tooltip={{ index: 7, title: 'Energy Used', value: '1,280 kWh' }}
            />
          </div>
          <div className="panel">
            <div className="panel-head">Energy Distribution by Department</div>
            <div style={{ paddingTop: 20 }}>
              <Gauge value={62} size={240} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const yText = useTransform(scrollYProgress, [0, 1], [0, 160])
  const fadeText = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const yBg = useTransform(scrollYProgress, [0, 1], [0, 220])
  const yDash = useTransform(scrollYProgress, [0, 1], [0, -80])
  const rotDash = useTransform(scrollYProgress, [0, 0.4], [10, 0])

  return (
    <section className="hero" id="home" ref={ref}>
      {/* photographic sky + daisy field (public/images/hero-bg.jpg) */}
      <motion.div className="hero-bg" style={{ y: yBg }}>
        <motion.div
          className="hero-bg-img"
          initial={{ scale: 1.14, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 2.4, ease }}
        />
      </motion.div>
      <div className="hero-bg-tint" />

      <motion.div className="container" style={{ position: 'relative', zIndex: 3, y: yText, opacity: fadeText }}>
        <motion.div
          className="hero-badge"
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, ease, delay: 0.3 }}
        >
          <b>NEW</b> Optivolt AI 2.0 is now live!
        </motion.div>

        <SplitText
          as="h1"
          className="h-display"
          trigger="mount"
          delay={0.45}
          stagger={0.018}
          text={['Smarter Energy Decisions.', 'Lower Costs. Cleaner Future.']}
        />

        <motion.p
          className="lead"
          initial={{ opacity: 0, y: 16, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 1, ease, delay: 1.1 }}
        >
          Monitor, analyze, and reduce energy consumption across your facilities with real-time AI insights and intelligent automation.
        </motion.p>

        <motion.div
          className="hero-ctas"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease, delay: 1.3 }}
        >
            <a href="#contact" className="btn btn--light">
              Get a Demo
              <span className="btn-icon">
                <ArrowUpRight />
              </span>
            </a>
            <a href="#platform" className="btn btn--dark">
              View Dashboard
            </a>
        </motion.div>
      </motion.div>

      <div className="hero-stage container" style={{ perspective: 1600 }}>
        <motion.div
          className="dash-shell"
          style={{ y: yDash, rotateX: rotDash, transformOrigin: '50% 0%' }}
          initial={{ opacity: 0, y: 120, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.4, ease, delay: 1.3 }}
        >
          <DashboardMock />
        </motion.div>
      </div>
      <div className="hero-fade" />
    </section>
  )
}
