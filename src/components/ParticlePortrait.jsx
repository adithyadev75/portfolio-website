import { useEffect, useRef, useState } from 'react'
import { animateParticlePortrait } from '../utils/animateParticlePortrait.js'
import { removePortraitPaper } from '../utils/removePortraitPaper.js'
import './ParticlePortrait.css'

const defaultOptions = {
  formationMs: 1780,
  desktopParticles: 1500,
  mobileParticles: 600,
  interactionRadius: 62,
  interactionStrength: 12,
}

export default function ParticlePortrait({ className, src, fallbackSrc, description, width, height, options, removePaper = false }) {
  const figureRef = useRef(null)
  const imageRef = useRef(null)
  const canvasRef = useRef(null)
  const [failedSources, setFailedSources] = useState([])
  const [transparentPortrait, setTransparentPortrait] = useState(null)
  const baseSrc = failedSources.includes(src)
    ? (failedSources.includes(fallbackSrc) ? undefined : fallbackSrc)
    : src
  const needsTransparency = removePaper && baseSrc === src
  const transparencyReady = transparentPortrait?.source === baseSrc
  const transparentSrc = needsTransparency && transparencyReady ? transparentPortrait.url : null
  const imageSrc = transparentSrc && !failedSources.includes(transparentSrc) ? transparentSrc : baseSrc
  const waitForTransparency = needsTransparency && !transparencyReady

  useEffect(() => {
    if (!baseSrc || !waitForTransparency) return undefined
    const image = imageRef.current
    let cancelled = false

    async function prepareTransparency() {
      let url = null
      try {
        await image.decode()
        if (cancelled) return
        url = removePortraitPaper(image, width, height)
      } catch {
        // Use the original portrait if decoding or canvas rendering is unavailable.
      }
      if (!cancelled) setTransparentPortrait({ source: baseSrc, url })
    }

    void prepareTransparency()
    return () => { cancelled = true }
  }, [baseSrc, waitForTransparency, width, height])

  useEffect(() => {
    if (!imageSrc || baseSrc !== src || waitForTransparency) return undefined

    return animateParticlePortrait(figureRef.current, imageRef.current, canvasRef.current, {
      ...defaultOptions,
      ...options,
    })
  }, [baseSrc, imageSrc, src, options, waitForTransparency])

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
          style={waitForTransparency ? { visibility: 'hidden' } : undefined}
          onError={() => setFailedSources((previous) => [...previous, imageSrc])}
        />
      )}
      <canvas ref={canvasRef} className="particle-portrait__canvas" aria-hidden="true" />
    </figure>
  )
}
