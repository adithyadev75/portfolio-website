import { useEffect, useState } from 'react'

const reducedMotionQuery = '(prefers-reduced-motion: reduce)'
const startPosition = { lineIndex: 0, characterCount: 0 }

export function useTerminalTyping(lines, {
  initialDelayMs,
  commandCharacterMs,
  introductionCharacterMs,
  lineDelayMs,
}) {
  const [position, setPosition] = useState(() => (
    lines.length && !window.matchMedia(reducedMotionQuery).matches ? startPosition : null
  ))

  useEffect(() => {
    if (!lines.length) return

    const motionPreference = window.matchMedia(reducedMotionQuery)
    let timerId
    let lineIndex = 0
    let characterCount = 0

    function typeCharacter() {
      const { length } = lines[lineIndex].text
      characterCount = Math.min(characterCount + 1, length)

      if (characterCount === length && lineIndex === lines.length - 1) {
        setPosition(null)
        return
      }

      setPosition({ lineIndex, characterCount })

      if (characterCount === length) {
        lineIndex += 1
        characterCount = 0
        timerId = window.setTimeout(typeCharacter, lineDelayMs)
      } else {
        const characterDelay = lineIndex === 0 ? commandCharacterMs : introductionCharacterMs
        timerId = window.setTimeout(typeCharacter, characterDelay)
      }
    }

    function finishForReducedMotion(preference) {
      if (preference.matches) {
        window.clearTimeout(timerId)
        setPosition(null)
      }
    }

    if (motionPreference.matches) {
      finishForReducedMotion(motionPreference)
    } else {
      timerId = window.setTimeout(typeCharacter, initialDelayMs)
    }

    motionPreference.addEventListener('change', finishForReducedMotion)

    return () => {
      window.clearTimeout(timerId)
      motionPreference.removeEventListener('change', finishForReducedMotion)
    }
  }, [lines, initialDelayMs, commandCharacterMs, introductionCharacterMs, lineDelayMs])

  return position
}
