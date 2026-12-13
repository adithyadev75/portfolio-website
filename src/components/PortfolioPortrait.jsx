import portrait from '../assets/images/portrait-particles.webp'
import portraitFallback from '../assets/images/portrait-fallback.png'
import portraitLight from '../assets/images/portrait-dotted-white.png'
import ParticlePortrait from './ParticlePortrait.jsx'

export default function PortfolioPortrait({ theme, className, description }) {
  const isLight = theme === 'light'

  return (
    <ParticlePortrait
      className={className}
      src={isLight ? portraitLight : portrait}
      fallbackSrc={portraitFallback}
      description={description}
      removePaper={isLight}
      width={isLight ? 1122 : 800}
      height={isLight ? 1402 : 1000}
    />
  )
}
