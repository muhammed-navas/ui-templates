import { useRef, useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Marquee from './components/Marquee.jsx'
import WhyKids from './components/WhyKids.jsx'
import Shop from './components/Shop.jsx'
import HowToBuy from './components/HowToBuy.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  const [cart, setCart] = useState(0)
  const [bump, setBump] = useState(false)
  const t = useRef(0)

  const addToCart = () => {
    setCart((c) => c + 1)
    setBump(true)
    clearTimeout(t.current)
    t.current = setTimeout(() => setBump(false), 450)
  }

  return (
    <>
      <Navbar cartCount={cart} bump={bump} />
      <main>
        <Hero />
        <Marquee />
        <WhyKids />
        <Shop onAdd={addToCart} />
        <HowToBuy />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
