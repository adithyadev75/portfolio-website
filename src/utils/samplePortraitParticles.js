export function samplePortraitParticles(image, width, height, limit) {
  const sample = document.createElement('canvas')
  sample.width = Math.min(image.naturalWidth, Math.round(width * 1.25))
  sample.height = Math.round(sample.width * height / width)

  const context = sample.getContext('2d', { willReadFrequently: true })
  if (!context) return []

  const { width: columns, height: rows } = sample
  context.drawImage(image, 0, 0, columns, rows)
  const { data } = context.getImageData(0, 0, columns, rows)
  const stride = columns * 4
  const cell = Math.max(3, Math.floor(Math.sqrt(columns * rows / (limit * 3))))
  const firstRow = Math.max(1, Math.floor(rows * 0.04))
  const lastRow = Math.floor(rows * 0.9)
  const candidates = []

  // Keep one luminous center per cell. Transparent background and flat shading cannot supply a dot.
  for (let top = firstRow; top < lastRow; top += cell) {
    for (let left = 1; left < columns - 1; left += cell) {
      let best = null
      for (let y = top; y < Math.min(top + cell, lastRow); y++) {
        for (let x = left; x < Math.min(left + cell, columns - 1); x++) {
          const offset = y * stride + x * 4
          const alpha = data[offset + 3]
          if (alpha < 80) continue

          const neighborAlpha = (
            data[offset - stride + 3] + data[offset + stride + 3]
            + data[offset - 1] + data[offset + 7]
          ) / 4
          const contrast = alpha - neighborAlpha
          if (contrast < 14) continue

          const light = (data[offset] * 0.21 + data[offset + 1] * 0.72 + data[offset + 2] * 0.07) / 255
          const score = contrast + alpha * (0.4 + 0.6 * light)
          if (!best || score > best.score) best = { x, y, offset, alpha, score }
        }
      }

      if (!best) continue

      // A coordinate hash distributes the budget and gives each dot a repeatable motion phase.
      const seed = ((Math.imul(best.x, 73856093) ^ Math.imul(best.y, 19349663)) >>> 0) / 4294967296
      const phase = seed * Math.PI * 2
      const scatter = 9 + seed * 17
      const { offset, alpha, score } = best
      candidates.push({
        x: (best.x + 0.5) * width / columns,
        y: (best.y + 0.5) * height / rows,
        radius: 0.48 + alpha / 255 * 0.49,
        color: `rgb(${data[offset]}, ${data[offset + 1]}, ${data[offset + 2]})`,
        opacity: Math.min(1, 0.43 + alpha / 255 * 0.58),
        rank: seed * 0.72 + score / 400 * 0.28,
        phase,
        scatterX: Math.cos(phase) * scatter,
        scatterY: Math.sin(phase) * scatter,
        drift: seed > 0.69,
        offsetX: 0,
        offsetY: 0,
      })
    }
  }

  candidates.sort((first, second) => second.rank - first.rank)
  return candidates.slice(0, limit)
}
