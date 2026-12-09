import { useEffect, useRef } from 'react'
import { animateParticleWaves } from '../utils/animateParticleWaves.js'
import './ParticleWaves.css'

const defaultSettings = {
  desktop: { canvasHeight: 220, spacing: 11, radius: 0.88, waveHeight: 30, rows: 17, budget: 2200, fps: 30, maxDpr: 1.5 },
  tablet: { canvasHeight: 172, spacing: 11, radius: 0.82, waveHeight: 24, rows: 13, budget: 1250, fps: 24, maxDpr: 1.5 },
  mobile: { canvasHeight: 128, spacing: 10.5, radius: 0.78, waveHeight: 17, rows: 10, budget: 420, fps: 0, maxDpr: 1.25 },
  frequency: 0.0063,
  speed: 0.52,
  blueOpacity: 0.73,
  goldIntensity: 0.64,
}

export default function ParticleWaves({ settings = defaultSettings }) {
  const canvasRef = useRef(null)

  useEffect(() => animateParticleWaves(canvasRef.current, settings), [settings])

  return (
    <canvas
      ref={canvasRef}
      className="particle-waves"
      aria-hidden="true"
      style={{
        '--waves-desktop-height': `${settings.desktop.canvasHeight}px`,
        '--waves-tablet-height': `${settings.tablet.canvasHeight}px`,
        '--waves-mobile-height': `${settings.mobile.canvasHeight}px`,
      }}
    />
  )
}
