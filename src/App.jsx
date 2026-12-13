import CustomCursor from './components/CustomCursor.jsx'
import DotWave from './components/DotWave.jsx'
import LandingDotWave from './components/LandingDotWave.jsx'
import Navbar from './components/Navbar.jsx'
import ParticleWaves from './components/ParticleWaves.jsx'
import SocialLinks from './components/SocialLinks.jsx'
import { useTheme } from './hooks/useTheme.js'
import About from './sections/About.jsx'
import Contact from './sections/Contact.jsx'
import Hero from './sections/Hero.jsx'
import Work from './sections/Work.jsx'
import './App.css'

const pages = { about: About, work: Work, contact: Contact }

export default function App({ page = 'home' }) {
  const [theme, toggleTheme] = useTheme()
  const Page = pages[page] ?? Hero
  const isLanding = Page === Hero
  const PageDotWave = isLanding ? LandingDotWave : DotWave

  return (
    <div className="portfolio-shell" id="top">
      <CustomCursor />
      <Navbar page={page} theme={theme} onThemeToggle={toggleTheme} />
      <main className="portfolio-main">
        <div className={isLanding ? 'portfolio-landing' : 'portfolio-page'}>
          <Page theme={theme} />
          <PageDotWave />
          <ParticleWaves />
          <footer className="portfolio-footer section-container">
            <SocialLinks iconOnly />
            <p className="portfolio-credit text-mono text-muted">© 2026 Adithya Dev</p>
          </footer>
        </div>
      </main>
    </div>
  )
}
