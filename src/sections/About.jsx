import portrait from '../assets/images/portrait-particles.webp'
import portraitFallback from '../assets/images/portrait-fallback.png'
import ParticlePortrait from '../components/ParticlePortrait.jsx'
import './About.css'

export default function About() {
  return (
    <div className="about section-container">
      <section className="about__intro" aria-labelledby="about-heading">
        <div className="about__bio">
          <p className="about__label text-mono text-highlight">About me</p>
          <h1 id="about-heading">Hi, I’m Adithya Dev.</h1>
          <p className="about__description text-muted">
            I’m an MCA student and aspiring developer based in Kerala, India. I’m interested in building projects that solve practical problems.
          </p>
          <a className="about__link text-highlight" href="/contact/">Get in touch</a>
        </div>
        <ParticlePortrait
          className="about__portrait"
          src={portrait}
          fallbackSrc={portraitFallback}
          description="Dotted portrait of Adithya Dev"
          width={800}
          height={1000}
        />
      </section>

      <section className="about__focus" aria-labelledby="about-focus-heading">
        <div>
          <p className="about__label text-mono text-highlight">Current interests</p>
          <h2 id="about-focus-heading">What I’m learning</h2>
        </div>
        <ul className="about__interests">
          <li>
            <h3>Artificial intelligence</h3>
            <p className="text-muted">How AI tools can help with everyday tasks.</p>
          </li>
          <li>
            <h3>Machine learning</h3>
            <p className="text-muted">How models learn from examples and perform on new data.</p>
          </li>
          <li>
            <h3>Data</h3>
            <p className="text-muted">How to spot patterns in data and explain what they mean.</p>
          </li>
        </ul>
      </section>
    </div>
  )
}
