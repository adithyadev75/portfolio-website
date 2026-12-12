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
        <a className="contact__link" href={`mailto:${email}`} aria-describedby="contact-email-placeholder">
          {email} <span className="contact__arrow" aria-hidden="true">↗</span>
        </a>
        <span id="contact-email-placeholder" className="contact__placeholder text-muted">Email placeholder</span>
      </p>

      <div className="contact__details">
        <p className="text-muted">Kerala, India</p>
        <ul className="contact__socials" aria-label="Social links">
          <li><a className="contact__link" href="https://github.com/adithyadev75">GitHub</a></li>
          <li>
            <a className="contact__link" href="https://www.linkedin.com/in/adithyadev75/" aria-describedby="contact-linkedin-placeholder">LinkedIn</a>
            <span id="contact-linkedin-placeholder" className="contact__placeholder text-muted"> (profile placeholder)</span>
          </li>
        </ul>
      </div>
    </section>
  )
}
