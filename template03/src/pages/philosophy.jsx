import React from 'react'
import ReactDOM from 'react-dom/client'
import SmoothScroll from '../components/SmoothScroll.jsx'
import Navbar from '../components/Navbar.jsx'
import Philosophy from '../components/Philosophy.jsx'
import Footer from '../components/Footer.jsx'
import '../styles.css'

function PhilosophyPage() {
  return (
    <SmoothScroll>
      <Navbar alwaysSolid page="philosophy" />
      <main>
        <Philosophy />
      </main>
      <Footer />
    </SmoothScroll>
  )
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <PhilosophyPage />
  </React.StrictMode>
)
