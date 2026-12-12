import SocialLinks from '../components/SocialLinks.jsx'
import './Contact.css'

const email = 'adithyadev75@gmail.com'

export default function Contact() {
  return (
    <section className="contact section-container" aria-labelledby="contact-heading">
      <p className="contact__label text-mono text-highlight">Let's connect</p>
      <h1 id="contact-heading" className="contact__heading">Have something in mind?</h1>
      <p className="contact__description text-muted">
        I'm always open to new opportunities, collaborations, and meaningful conversations. Feel free to reach out!
      </p>

      <p className="contact__email">
        <a className="contact__link" href={`mailto:${email}`}>
          {email} <span className="contact__arrow" aria-hidden="true">↗</span>
        </a>
      </p>

      <div className="contact__details">
        <p className="text-muted">Kerala, India</p>
        <SocialLinks />
      </div>
    </section>
  )
}
