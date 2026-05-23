import { useIntersectionObserver } from './hooks/useIntersectionObserver'
import Hero from './sections/Hero'
import HowItWorks from './sections/HowItWorks'
import Trust from './sections/Trust'
import Fee from './sections/Fee'
import Sports from './sections/Sports'
import MatchCard from './sections/MatchCard'
import FAQ from './sections/FAQ'
import Footer from './sections/Footer'
import './App.css'

function App() {
  useIntersectionObserver()

  return (
    <div>
      {/* Film grain texture overlay */}
      <div className="grain-overlay" aria-hidden="true" />
      <Hero />
      <HowItWorks />
      <Trust />
      <Fee />
      <Sports />
      <MatchCard />
      <FAQ />
      <Footer />
    </div>
  )
}

export default App
