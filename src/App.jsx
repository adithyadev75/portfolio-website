import CustomCursor from './components/CustomCursor.jsx'
import LandingDotWave from './components/LandingDotWave.jsx'
import Navbar from './components/Navbar.jsx'
import ParticleWaves from './components/ParticleWaves.jsx'
import Hero from './sections/Hero.jsx'
import './App.css'

export default function App() {
  return (
    <div className="portfolio-shell" id="top">
      <CustomCursor />
      <Navbar />
      <main className="portfolio-main">
        <div className="portfolio-landing">
          <Hero />
          <LandingDotWave />
          <ParticleWaves />
        </div>
      </main>
    </div>
  )
}
