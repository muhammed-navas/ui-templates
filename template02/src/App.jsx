import { useEffect } from 'react'
import Lenis from 'lenis'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import BestPicks from './components/BestPicks.jsx'
import NewArrivals from './components/NewArrivals.jsx'
import LineUp from './components/LineUp.jsx'
import Banners from './components/Banners.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  // Buttery inertia scrolling (skipped when the user prefers reduced motion)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ duration: 1.15, easing: (t) => 1 - Math.pow(1 - t, 4) })
    let id
    const raf = (time) => {
      lenis.raf(time)
      id = requestAnimationFrame(raf)
    }
    id = requestAnimationFrame(raf)
    return () => {
      cancelAnimationFrame(id)
      lenis.destroy()
    }
  }, [])

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <BestPicks />
        <NewArrivals />
        <LineUp />
        <Banners />
      </main>
      <Footer />
    </>
  )
}
