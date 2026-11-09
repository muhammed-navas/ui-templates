import { motion, useScroll, useSpring } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Features from './components/Features'
import UseCases from './components/UseCases'
import Integrations from './components/Integrations'
import WhyChoose from './components/WhyChoose'
import MetricsFaq from './components/MetricsFaq'
import Footer from './components/Footer'

export default function App() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  return (
    <>
      <motion.div
        style={{ scaleX, transformOrigin: '0 50%', position: 'fixed', top: 0, left: 0, right: 0, height: 2, background: '#ffffff', zIndex: 60, mixBlendMode: 'difference' }}
      />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Features />
        <UseCases />
        <Integrations />
        <WhyChoose />
        <MetricsFaq />
      </main>
      <Footer />
    </>
  )
}
