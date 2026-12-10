import './DotWave.css'

const columns = Array.from({ length: 42 }, (_, index) => index)

export default function DotWave() {
  return (
    <div className="dot-wave" aria-hidden="true">
      {columns.map((index) => (
        <span
          key={index}
          className="dot-wave__column"
          style={{ '--dot-wave-delay': `${index * -340}ms` }}
        />
      ))}
    </div>
  )
}
