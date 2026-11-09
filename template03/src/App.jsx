import SmoothScroll from './components/SmoothScroll.jsx'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import BestSellers from './components/BestSellers.jsx'
import Categories from './components/Categories.jsx'
import Promo from './components/Promo.jsx'
import Process from './components/Process.jsx'
import Ingredients from './components/Ingredients.jsx'
import GlowClub from './components/GlowClub.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <SmoothScroll>
      <Navbar />
      <main>
        <Hero />
        <BestSellers />
        <Categories />
        <Promo />
        <Process />
        <Ingredients />
        <GlowClub />
      </main>
      <Footer />
    </SmoothScroll>
  )
}
