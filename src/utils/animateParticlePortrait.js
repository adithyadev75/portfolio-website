import { samplePortraitParticles } from './samplePortraitParticles.js'

function paintPortrait(context, art, pointer, elapsed, delta, { formationMs, interactionRadius, interactionStrength }) {
  const { base, width, height, particles, compact } = art
  const remaining = formationMs > 0 ? (1 - Math.min(1, elapsed / formationMs)) ** 3 : 0
  const interactionSquared = interactionRadius ** 2
  const follow = 1 - Math.exp(-delta / 90)
  const scatter = compact ? 0.58 : 1

  context.clearRect(0, 0, width, height)
  context.globalAlpha = 1 - remaining * 0.48
  context.drawImage(base, 0, 0, width, height)

  for (const dot of particles) {
    let pushX = 0
    let pushY = 0

    if (pointer.active && remaining < 0.25) {
      const dx = dot.x - pointer.x
      const dy = dot.y - pointer.y
      const squared = dx * dx + dy * dy
      if (squared > 0.01 && squared < interactionSquared) {
        const distance = Math.sqrt(squared)
        const force = (1 - distance / interactionRadius) ** 2 * interactionStrength / distance
        pushX = dx * force
        pushY = dy * force
      }
    }

    dot.offsetX += (pushX - dot.offsetX) * follow
    dot.offsetY += (pushY - dot.offsetY) * follow
    const sway = dot.drift && !compact ? Math.sin(elapsed * 0.0016 + dot.phase) : 0
    const x = dot.x + dot.scatterX * remaining * scatter + dot.offsetX + sway * 0.38
    const y = dot.y + dot.scatterY * remaining * scatter + dot.offsetY + sway * 0.24

    context.globalAlpha = Math.min(1, dot.opacity * (1 - remaining * 0.22) * (1 + sway * 0.045))
    context.fillStyle = dot.color
    context.beginPath()
    context.arc(x, y, dot.radius, 0, Math.PI * 2)
    context.fill()
  }

  context.globalAlpha = 1
}

export function animateParticlePortrait(figure, image, canvas, options) {
  if (!window.ResizeObserver || !window.IntersectionObserver) return undefined

  const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
  const compact = window.matchMedia('(max-width: 47.999rem), (pointer: coarse)')
  const finePointer = window.matchMedia('(any-pointer: fine)')
  const pointer = { x: 0, y: 0, active: false }
  let ready = image.complete && image.naturalWidth > 0
  let visible = false
  let failed = false
  let frame = null
  let art = null
  let context = null
  let width = 0
  let height = 0
  let elapsed = 0
  let lastPaint = null
  let averageCost = 0
  let measuredFrames = 0
  let densityScale = 1

  function stop() {
    if (frame !== null) window.cancelAnimationFrame(frame)
    frame = null
    lastPaint = null
    pointer.active = false
  }

  function sync() {
    if (motion.matches) {
      elapsed = options.formationMs
      delete figure.dataset.rendering
    }

    if (failed || !ready || !visible || document.hidden || motion.matches || !width || !height) {
      stop()
      return
    }

    const needsPaint = !compact.matches || elapsed < options.formationMs || !art || !figure.dataset.rendering
    if (frame === null && needsPaint) frame = window.requestAnimationFrame(render)
  }

  function prepare() {
    const pixelRatio = Math.min(window.devicePixelRatio || 1, compact.matches ? 1.5 : 1.75)
    const budget = compact.matches ? options.mobileParticles : options.desktopParticles
    const limit = Math.round(Math.min(budget, width * height / 115) * densityScale)
    const particles = samplePortraitParticles(image, width, height, limit)
    const base = document.createElement('canvas')
    base.width = Math.round(width * pixelRatio)
    base.height = Math.round(height * pixelRatio)

    const backing = base.getContext('2d')
    context ??= canvas.getContext('2d')
    if (!backing || !context || !particles.length) return null

    backing.setTransform(base.width / width, 0, 0, base.height / height, 0, 0)
    backing.drawImage(image, 0, 0, width, height)

    // Remove the centers of the moving dots from the cached still so repulsion moves real detail.
    backing.globalCompositeOperation = 'destination-out'
    for (const dot of particles) {
      backing.beginPath()
      backing.arc(dot.x, dot.y, dot.radius * 0.9, 0, Math.PI * 2)
      backing.fill()
    }

    canvas.width = base.width
    canvas.height = base.height
    context.setTransform(base.width / width, 0, 0, base.height / height, 0, 0)
    return { base, width, height, particles, compact: compact.matches, pixelRatio }
  }

  function render(timestamp) {
    frame = null
    const interval = compact.matches ? (elapsed < options.formationMs ? 32 : 47) : (elapsed < options.formationMs ? 16 : 32)
    if (lastPaint !== null && timestamp - lastPaint < interval) {
      sync()
      return
    }

    try {
      const pixelRatio = Math.min(window.devicePixelRatio || 1, compact.matches ? 1.5 : 1.75)
      if (!art || art.pixelRatio !== pixelRatio) art = prepare()
      if (!art) throw new Error('Portrait canvas unavailable')

      const delta = lastPaint === null ? 0 : timestamp - lastPaint
      lastPaint = timestamp
      elapsed += delta
      const start = performance.now()
      paintPortrait(context, art, pointer, elapsed, Math.min(delta, 100), options)
      averageCost += (performance.now() - start - averageCost) * 0.12
      measuredFrames++

      if (measuredFrames >= 24 && averageCost > 9 && densityScale > 0.6) {
        densityScale *= 0.76
        measuredFrames = 0
        averageCost = 0
        art = null
      }

      if (!figure.dataset.rendering) figure.dataset.rendering = 'true'
    } catch {
      failed = true
      delete figure.dataset.rendering
    }

    sync()
  }

  function handleImageLoad() {
    ready = image.naturalWidth > 0
    sync()
  }

  function handlePointerMove(event) {
    pointer.active = finePointer.matches && !compact.matches && event.pointerType !== 'touch'
    if (!pointer.active) return

    const bounds = figure.getBoundingClientRect()
    pointer.x = event.clientX - bounds.left
    pointer.y = event.clientY - bounds.top
  }

  function handlePointerLeave() {
    pointer.active = false
  }

  function resetSizing() {
    art = null
    sync()
  }

  const resize = new ResizeObserver(([entry]) => {
    width = entry.contentRect.width
    height = entry.contentRect.height
    resetSizing()
  })
  const intersection = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    sync()
  })

  resize.observe(figure)
  intersection.observe(figure)
  image.addEventListener('load', handleImageLoad)
  figure.addEventListener('pointermove', handlePointerMove, { passive: true })
  figure.addEventListener('pointerleave', handlePointerLeave)
  figure.addEventListener('pointercancel', handlePointerLeave)
  document.addEventListener('visibilitychange', sync)
  motion.addEventListener('change', sync)
  compact.addEventListener('change', resetSizing)

  return () => {
    stop()
    delete figure.dataset.rendering
    resize.disconnect()
    intersection.disconnect()
    image.removeEventListener('load', handleImageLoad)
    figure.removeEventListener('pointermove', handlePointerMove)
    figure.removeEventListener('pointerleave', handlePointerLeave)
    figure.removeEventListener('pointercancel', handlePointerLeave)
    document.removeEventListener('visibilitychange', sync)
    motion.removeEventListener('change', sync)
    compact.removeEventListener('change', resetSizing)
  }
}
