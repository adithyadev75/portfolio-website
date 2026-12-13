import { useEffect, useRef, useState } from 'react'
import { animateParticlePortrait } from '../utils/animateParticlePortrait.js'
import { renderPortraitInk } from '../utils/renderPortraitInk.js'
import './ParticlePortrait.css'

const defaultOptions = {
  formationMs: 1780,
  desktopParticles: 1500,
  mobileParticles: 600,
  interactionRadius: 62,
  interactionStrength: 12,
}

export default function ParticlePortrait({ className, src, fallbackSrc, description, width, height, options, useDarkInk = false }) {
  const figureRef = useRef(null)
  const imageRef = useRef(null)
  const canvasRef = useRef(null)
  const [failedSources, setFailedSources] = useState([])
  const [inkPortrait, setInkPortrait] = useState(null)
  const baseSrc = failedSources.includes(src)
    ? (failedSources.includes(fallbackSrc) ? undefined : fallbackSrc)
    : src
  const inkReady = inkPortrait?.source === baseSrc
  const inkSrc = useDarkInk && inkReady ? inkPortrait?.url : null
  const imageSrc = inkSrc && !failedSources.includes(inkSrc) ? inkSrc : baseSrc
  const waitForInk = useDarkInk && !inkReady

  useEffect(() => {
    if (!baseSrc || !waitForInk) return undefined
    const image = imageRef.current
    let cancelled = false

    async function prepareInk() {
      let url = null
      try {
        await image.decode()
        if (cancelled) return
        url = renderPortraitInk(image, width, height)
      } catch {
        // Use the original portrait if decoding or canvas rendering is unavailable.
      }
      if (!cancelled) setInkPortrait({ source: baseSrc, url })
    }

    void prepareInk()
    return () => { cancelled = true }
  }, [baseSrc, waitForInk, width, height])

  useEffect(() => {
    if (!imageSrc || baseSrc !== src || waitForInk) return undefined

    return animateParticlePortrait(figureRef.current, imageRef.current, canvasRef.current, {
      ...defaultOptions,
      ...options,
    })
  }, [baseSrc, imageSrc, src, options, waitForInk])

  return (
    <figure
      className={className ? `particle-portrait ${className}` : 'particle-portrait'}
      ref={figureRef}
      role="img"
      aria-label={description}
      style={{ aspectRatio: `${width} / ${height}` }}
    >
      {imageSrc && (
        <img
          ref={imageRef}
          className="particle-portrait__image"
          src={imageSrc}
          width={width}
          height={height}
          alt=""
          decoding="async"
          onError={() => setFailedSources((previous) => [...previous, imageSrc])}
        />
      )}
      <canvas ref={canvasRef} className="particle-portrait__canvas" aria-hidden="true" />
    </figure>
  )
}
