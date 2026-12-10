import './LandingDotWave.css'

const columns = Array.from({ length: 36 }, (_, index) => index)

export default function LandingDotWave() {
  return (
    <div className="landing-dot-wave" aria-hidden="true">
      {columns.map((index) => (
        <span
          key={index}
          className="landing-dot-wave__column"
          style={{ '--dot-wave-delay': `${index * -340}ms` }}
        />
      ))}
    </div>
  )
}
