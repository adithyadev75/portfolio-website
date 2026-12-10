import ContactDotWave from './components/ContactDotWave.jsx'
import CustomCursor from './components/CustomCursor.jsx'
import Navbar from './components/Navbar.jsx'
import ParticleWaves from './components/ParticleWaves.jsx'
import Contact from './sections/Contact.jsx'
import Hero from './sections/Hero.jsx'
import './App.css'

export default function App({ isContact }) {
  return (
    <div className="portfolio-shell" id="top">
      <CustomCursor />
      <Navbar isContact={isContact} />
      <main className="portfolio-main">
        <div className={isContact ? 'portfolio-contact' : 'portfolio-landing'}>
          {isContact ? <Contact /> : <Hero />}
          {isContact && <ContactDotWave />}
          <ParticleWaves />
        </div>
      </main>
    </div>
  )
}
