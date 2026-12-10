import portrait from '../assets/images/portrait-particles.webp'
import portraitFallback from '../assets/images/portrait-fallback.png'
import ParticlePortrait from '../components/ParticlePortrait.jsx'
import Terminal from '../components/Terminal.jsx'
import { terminalIntro } from '../data/terminalIntro.js'
import './Hero.css'

export default function Hero() {
  return (
    <section className="hero section-container" aria-labelledby="hero-heading">
      <div className="hero__intro">
        <Terminal title={terminalIntro.title} lines={terminalIntro.lines} headingId="hero-heading" />
        <a className="button button--primary hero__projects-link" href="/work/">View Projects</a>
      </div>

      <div className="hero__portrait">
        <ParticlePortrait
          src={portrait}
          fallbackSrc={portraitFallback}
          description="Dotted portrait of Adithya Dev smiling, with silver, royal blue, and gold highlights"
          width={800}
          height={1000}
        />
      </div>
    </section>
  )
}
