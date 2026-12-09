import portrait from '../assets/images/portrait-particles.webp'
import portraitFallback from '../assets/images/portrait-fallback.png'
import ParticlePortrait from '../components/ParticlePortrait.jsx'
import Terminal from '../components/Terminal.jsx'
import { terminalIntro } from '../data/terminalIntro.js'
import { preventMissingFragment } from '../utils/preventMissingFragment.js'
import './Hero.css'

export default function Hero() {
  return (
    <section className="hero section-container" aria-labelledby="hero-heading">
      <div className="hero__intro">
        <Terminal title={terminalIntro.title} lines={terminalIntro.lines} headingId="hero-heading" />

        <div className="hero__actions">
          <a className="button button--primary" href="#projects" onClick={preventMissingFragment}>
            View Projects
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M2.5 8h10m-4-4 4 4-4 4" />
            </svg>
          </a>
          <a className="button button--secondary" href="#about" onClick={preventMissingFragment}>About Me</a>
        </div>
      </div>

      <ParticlePortrait
        className="hero__portrait"
        src={portrait}
        fallbackSrc={portraitFallback}
        description="Dotted portrait of Adithya Dev smiling, with silver, royal blue, and gold highlights"
        width={800}
        height={1000}
      />
    </section>
  )
}
