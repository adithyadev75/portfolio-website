const turn = Math.PI * 2

function createWaveField(width, height, profile, frequency, density) {
  const particles = []
  const rowBudget = Math.max(1, Math.floor(profile.budget * density / profile.rows))

  for (let row = 0; row < profile.rows; row++) {
    const depth = row / (profile.rows - 1 || 1)
    const perspective = 0.8 + depth * 0.48
    const columns = Math.min(rowBudget, Math.max(1, Math.ceil(width / (profile.spacing * perspective))))
    const gap = width / columns
    const baseline = height * (0.14 + 0.86 * depth ** 1.52)
    const amplitude = profile.waveHeight * (0.59 + depth * 0.59)

    for (let column = 0; column < columns; column++) {
      const x = (column + 0.5) * gap
      const variation = ((column * 13 + row * 7) % 19) / 18
      const goldPatch = row % 4 === 2
        ? Math.max(0, (Math.cos(x * 0.009 + depth * 9) - 0.26) / 0.74)
        : 0

      particles.push({
        x,
        baseline,
        amplitude,
        primaryPhase: x * frequency + depth * 6.4,
        secondaryPhase: x * frequency * 1.8 - depth * 4.1 + 0.8,
        radius: profile.radius * (0.65 + depth * 0.48 + variation * 0.12),
        opacity: (0.28 + depth * 0.67) * (0.79 + variation * 0.21),
        light: variation > 0.4,
        goldPatch,
      })
    }
  }

  return particles
}

function paintWaves(context, field, time, settings) {
  const { width, height, particles, blue, lightBlue, gold } = field
  const phase = time * settings.speed / 1000
  context.clearRect(0, 0, width, height)

  for (const dot of particles) {
    const lift = Math.sin(dot.primaryPhase - phase) * 0.72
      + Math.sin(dot.secondaryPhase + phase * 0.66) * 0.28
    const y = dot.baseline - lift * dot.amplitude
    const fade = Math.min(1, (y - height * 0.12) / (height * 0.34), (height - y) / (height * 0.1))
    if (fade <= 0) continue

    const blueAlpha = fade * dot.opacity * settings.blueOpacity
    context.fillStyle = dot.light ? lightBlue : blue
    context.globalAlpha = blueAlpha
    context.beginPath()
    context.arc(dot.x, y, dot.radius, 0, turn)
    context.fill()

    const crest = Math.max(0, Math.min(1, (lift - 0.2) / 0.62))
    const goldAlpha = fade * dot.goldPatch * crest * settings.goldIntensity
    if (goldAlpha < 0.025) continue

    context.fillStyle = gold
    context.globalAlpha = goldAlpha
    context.fill()
  }

  context.globalAlpha = 1
}

export function animateParticleWaves(canvas, settings) {
  if (!window.ResizeObserver || !window.IntersectionObserver) return undefined

  let context
  try {
    context = canvas.getContext('2d')
  } catch {
    return undefined
  }
  if (!context) return undefined

  const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
  let width = 0
  let height = 0
  let visible = false
  let failed = false
  let frame = null
  let field = null
  let lastPaint = null
  let elapsed = 0
  let density = 1
  let averageDrawCost = 0
  let renderedFrames = 0

  function stop() {
    if (frame !== null) window.cancelAnimationFrame(frame)
    frame = null
    lastPaint = null
  }

  function sync() {
    if (failed || !visible || document.hidden || !width || !height) {
      stop()
      return
    }

    if (frame === null) frame = window.requestAnimationFrame(render)
  }

  function prepare() {
    const styles = window.getComputedStyle(canvas)
    const profile = settings[styles.getPropertyValue('--waves-profile').trim()] ?? settings.mobile
    const dpr = Math.min(window.devicePixelRatio || 1, profile.maxDpr)
    canvas.width = Math.max(1, Math.round(width * dpr))
    canvas.height = Math.max(1, Math.round(height * dpr))
    context.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0)

    return {
      width,
      height,
      profile,
      dpr,
      blue: styles.getPropertyValue('--color-accent-blue').trim(),
      lightBlue: styles.color,
      gold: styles.getPropertyValue('--color-accent-gold').trim(),
      particles: createWaveField(width, height, profile, settings.frequency, density),
    }
  }

  function render(timestamp) {
    frame = null

    try {
      if (!field || field.dpr !== Math.min(window.devicePixelRatio || 1, field.profile.maxDpr)) field = prepare()

      const animated = !motion.matches && field.profile.fps > 0
      const interval = 1000 / field.profile.fps - 0.75
      if (animated && lastPaint !== null && timestamp - lastPaint < interval) {
        sync()
        return
      }

      if (animated && lastPaint !== null) elapsed += timestamp - lastPaint
      lastPaint = animated ? timestamp : null
      const start = performance.now()
      paintWaves(context, field, animated ? elapsed : 0, settings)

      if (!animated) return

      averageDrawCost += (performance.now() - start - averageDrawCost) * 0.12
      renderedFrames++
      if (renderedFrames >= 28 && averageDrawCost > 4.5 && density > 0.62) {
        density *= 0.78
        renderedFrames = 0
        averageDrawCost = 0
        field = null
      }
      sync()
    } catch {
      failed = true
      // Resetting the backing store removes a partially drawn frame and leaves the navy background.
      canvas.width = 1
      stop()
    }
  }

  function handleMotionChange() {
    stop()
    sync()
  }

  const resize = new ResizeObserver(([entry]) => {
    width = entry.contentRect.width
    height = entry.contentRect.height
    field = null
    sync()
  })
  const intersection = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    sync()
  })

  resize.observe(canvas)
  intersection.observe(canvas)
  document.addEventListener('visibilitychange', sync)
  motion.addEventListener('change', handleMotionChange)

  return () => {
    stop()
    resize.disconnect()
    intersection.disconnect()
    document.removeEventListener('visibilitychange', sync)
    motion.removeEventListener('change', handleMotionChange)
  }
}
