import React from 'react'
import ReactDOM from 'react-dom/client'
import { MotionConfig, MotionGlobalConfig } from 'framer-motion'
import App from './App'
import './styles.css'

// Dev helper: open the page with ?noanim to jump every animation to its final state
if (new URLSearchParams(window.location.search).has('noanim')) {
  MotionGlobalConfig.skipAnimations = true
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <MotionConfig reducedMotion="user">
      <App />
    </MotionConfig>
  </React.StrictMode>
)
