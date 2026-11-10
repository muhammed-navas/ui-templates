import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Partners from './components/Partners.jsx'
import Destinations from './components/Destinations.jsx'
import Promos from './components/Promos.jsx'
import Offers from './components/Offers.jsx'
import Overview from './components/Overview.jsx'
import WindowCta from './components/WindowCta.jsx'
import Pricing from './components/Pricing.jsx'
import Faq from './components/Faq.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Partners />
        <Destinations />
        <Promos />
        <Offers />
        <Overview />
        <WindowCta />
        <Pricing />
        <Faq />
      </main>
      <Footer />
    </>
  )
}
