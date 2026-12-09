import './Terminal.css'

export default function Terminal({ title, lines, headingId }) {
  return (
    <div className="terminal card-surface">
      <div className="terminal__bar" aria-hidden="true">
        <div className="terminal__indicators">
          <span className="terminal__indicator terminal__indicator--red" />
          <span className="terminal__indicator terminal__indicator--yellow" />
          <span className="terminal__indicator terminal__indicator--green" />
        </div>
        <span className="terminal__title">{title}</span>
      </div>

      <div className="terminal__body">
        {lines.map(({ id, text, isHeading }, index) => (
          <div className="terminal__line" key={id}>
            <span className="terminal__number" aria-hidden="true">{index + 1}</span>
            {isHeading ? (
              <h1 className="terminal__heading text-highlight" id={headingId}>{text}</h1>
            ) : (
              <p>{text}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
