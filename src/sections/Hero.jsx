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

      <div className="hero__artwork-placeholder" aria-hidden="true" />
    </section>
  )
}
