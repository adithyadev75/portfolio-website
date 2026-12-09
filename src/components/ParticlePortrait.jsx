import { useEffect, useRef, useState } from 'react'
import { animateParticlePortrait } from '../utils/animateParticlePortrait.js'
import './ParticlePortrait.css'

const defaultOptions = {
  formationMs: 1780,
  desktopParticles: 1500,
  mobileParticles: 600,
  interactionRadius: 62,
  interactionStrength: 12,
}

export default function ParticlePortrait({ className, src, fallbackSrc, description, width, height, options }) {
  const figureRef = useRef(null)
  const imageRef = useRef(null)
  const canvasRef = useRef(null)
  const [failedSources, setFailedSources] = useState([])
  const imageSrc = failedSources.includes(src)
    ? (failedSources.includes(fallbackSrc) ? undefined : fallbackSrc)
    : src

  useEffect(() => {
    if (!imageSrc || imageSrc !== src) return undefined

    return animateParticlePortrait(figureRef.current, imageRef.current, canvasRef.current, {
      ...defaultOptions,
      ...options,
    })
  }, [imageSrc, src, options])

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
