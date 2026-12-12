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
        <ul className="contact__socials" aria-label="Social links">
          <li>
            <a className="contact__link" href="https://www.linkedin.com/in/adithyadev75/">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
                <circle cx="5" cy="5" r="1.6" />
                <path d="M3.5 9h3v12h-3zM10 9h3v2c.7-1.3 1.9-2 3.6-2 2.5 0 4.4 1.8 4.4 4.7V21h-3v-6.7c0-1.5-.8-2.4-2.3-2.4S13 13 13 14.6V21h-3z" />
              </svg>
              LinkedIn
            </a>
          </li>
          <li>
            <a className="contact__link" href="https://github.com/adithyadev75">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M9 21v-3.1c0-.7.2-1.2.6-1.6-3.6-.4-5.5-2.2-5.5-5.3 0-1.3.4-2.3 1.2-3.2-.4-1.3-.3-2.5.2-3.6 1.3.1 2.4.5 3.5 1.4a12 12 0 0 1 6 0c1.1-.9 2.2-1.3 3.5-1.4.5 1.1.6 2.3.2 3.6.8.9 1.2 1.9 1.2 3.2 0 3.1-1.9 4.9-5.5 5.3.4.4.6.9.6 1.6V21" />
                <path d="M9 19c-2.4.6-3.7-.2-4.4-1.6-.4-.8-1-1.2-1.6-1.2" />
              </svg>
              GitHub
            </a>
          </li>
        </ul>
      </div>
    </section>
  )
}
