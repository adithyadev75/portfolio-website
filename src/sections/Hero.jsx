import PortfolioPortrait from '../components/PortfolioPortrait.jsx'
import Terminal from '../components/Terminal.jsx'
import { terminalIntro } from '../data/terminalIntro.js'
import './Hero.css'

export default function Hero({ theme }) {
  return (
    <section className="hero section-container" aria-labelledby="hero-heading">
      <div className="hero__intro">
        <Terminal title={terminalIntro.title} lines={terminalIntro.lines} headingId="hero-heading" />
      </div>

      <div className="hero__portrait">
        <PortfolioPortrait
          theme={theme}
          description="Dotted portrait of Adithya Dev smiling"
        />
      </div>
    </section>
  )
}
