import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import LiveTicker from './components/LiveTicker'
import About from './components/About'
import Pillars from './components/Pillars'
import HowItWorks from './components/HowItWorks'
import CommunityStats from './components/CommunityStats'
import FeatureMerge from './components/FeatureMerge'
import CTA from './components/CTA'
import Footer from './components/Footer'
import XPToast from './components/XPToast'
import BadgeUnlock from './components/BadgeUnlock'

function App() {
  const [showToast, setShowToast] = useState(false)
  const [showBadge, setShowBadge] = useState(false)
  const [toastTriggered, setToastTriggered] = useState(false)

  const triggerXP = () => {
    if (toastTriggered) return
    setToastTriggered(true)
    setShowToast(true)
    setTimeout(() => {
      setShowToast(false)
      setTimeout(() => setShowBadge(true), 800)
    }, 3000)
  }

  return (
    <div className="min-h-screen bg-[var(--color-bg)] font-[var(--font-body)]">
      <Navbar />
      <Hero />
      <LiveTicker />
      <About />
      <Pillars onVisible={triggerXP} />
      <HowItWorks />
      <FeatureMerge />
      <CommunityStats />
      <CTA />
      <Footer />
      <XPToast show={showToast} message="+25 XP — Issue Reported!" />
      <BadgeUnlock show={showBadge} onDismiss={() => setShowBadge(false)} />
    </div>
  )
}

export default App
