import CustomCursor from './components/CustomCursor.jsx'
import DotWave from './components/DotWave.jsx'
import Navbar from './components/Navbar.jsx'
import ParticleWaves from './components/ParticleWaves.jsx'
import About from './sections/About.jsx'
import Contact from './sections/Contact.jsx'
import Hero from './sections/Hero.jsx'
import Work from './sections/Work.jsx'
import './App.css'

const pages = { about: About, work: Work, contact: Contact }

export default function App({ page = 'home' }) {
  const Page = pages[page] ?? Hero
  const isLanding = Page === Hero

  return (
    <div className="portfolio-shell" id="top">
      <CustomCursor />
      <Navbar page={page} />
      <main className="portfolio-main">
        <div className={isLanding ? 'portfolio-landing' : 'portfolio-page'}>
          <Page />
          {!isLanding && <DotWave />}
          <ParticleWaves />
        </div>
      </main>
    </div>
  )
}
