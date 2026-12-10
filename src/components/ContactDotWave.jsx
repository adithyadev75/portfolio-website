import './ContactDotWave.css'

const columns = Array.from({ length: 42 }, (_, index) => index)

export default function ContactDotWave() {
  return (
    <div className="contact-dot-wave" aria-hidden="true">
      {columns.map((index) => (
        <span
          key={index}
          className="contact-dot-wave__column"
          style={{ '--contact-dot-delay': `${index * -340}ms` }}
        />
      ))}
    </div>
  )
}
