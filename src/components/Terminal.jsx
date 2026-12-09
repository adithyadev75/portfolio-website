import { useTerminalTyping } from '../hooks/useTerminalTyping.js'
import './Terminal.css'

const typingTiming = {
  initialDelayMs: 300,
  commandCharacterMs: 45,
  introductionCharacterMs: 21,
  lineDelayMs: 135,
  cursorBlinkMs: 900,
}

export default function Terminal({ title, lines, headingId }) {
  const position = useTerminalTyping(lines, typingTiming)
  const cursorLine = position?.lineIndex ?? lines.length - 1
  const cursor = (
    <span
      className="terminal__cursor"
      aria-hidden="true"
      data-blinking={position === null}
      style={{ '--terminal-cursor-blink-duration': `${typingTiming.cursorBlinkMs}ms` }}
    />
  )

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
        {lines.map(({ id, text, isHeading }, index) => {
          const Line = isHeading ? 'h1' : 'p'
          const lineCursor = index === cursorLine ? cursor : null
          const visibleLength = position && index >= cursorLine
            ? (index === cursorLine ? position.characterCount : 0)
            : text.length

          return (
            <div className="terminal__line" key={id}>
              <span className="terminal__number" aria-hidden="true">{index + 1}</span>
              <Line
                className={isHeading ? 'terminal__heading text-highlight' : undefined}
                id={isHeading ? headingId : undefined}
              >
                {visibleLength === text.length ? (
                  <>{text}{lineCursor}</>
                ) : (
                  <>
                    <span className="terminal__accessible-text">{text}</span>
                    <span aria-hidden="true">
                      {text.slice(0, visibleLength)}{lineCursor}
                      <span className="terminal__untyped">{text.slice(visibleLength)}</span>
                    </span>
                  </>
                )}
              </Line>
            </div>
          )
        })}
      </div>
    </div>
  )
}
