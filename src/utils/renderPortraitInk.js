const dotSpacing = 2
const ink = '#242d3d'
const blueInk = '#364d6d'

function clampUnit(value) {
  return Math.min(1, Math.max(0, value))
}

function luminance(pixels, offset) {
  const light = pixels[offset] * 0.2126 + pixels[offset + 1] * 0.7152 + pixels[offset + 2] * 0.0722
  return light * pixels[offset + 3] / (255 * 255)
}

function readLayer(context, image, blur) {
  const { width, height } = context.canvas
  context.clearRect(0, 0, width, height)
  context.filter = blur ? `blur(${blur}px)` : 'none'
  context.drawImage(image, 0, 0, width, height)
  return context.getImageData(0, 0, width, height).data
}

function measureContours(pixels, width, height) {
  const left = new Int32Array(height).fill(width)
  const right = new Int32Array(height).fill(-1)
  const top = new Int32Array(width).fill(height)

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (pixels[(y * width + x) * 4 + 3] < 6) continue
      left[y] = Math.min(left[y], x)
      right[y] = x
      top[x] = Math.min(top[x], y)
    }
  }

  return { left, right, top }
}

export function renderPortraitInk(image, width, height) {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const context = canvas.getContext('2d', { willReadFrequently: true })
  if (!context) return null

  const source = readLayer(context, image, 0)
  const detail = readLayer(context, image, 1.15)
  const softDetail = readLayer(context, image, 2.65)
  const edge = readLayer(context, image, 12)
  const silhouette = readLayer(context, image, 22)
  const { left, right, top } = measureContours(edge, width, height)
  context.filter = 'none'
  context.clearRect(0, 0, width, height)

  const shading = context.createImageData(width, height)
  const dotDensity = new Float32Array(width * height)

  for (let y = 1; y < height - 1; y++) {
    // Close sparse gaps in the hair while letting the original shoulders and wave edges fade out.
    const head = clampUnit((height * 0.45 - y) / (height * 0.18))
    for (let x = 1; x < width - 1; x++) {
      const i = (y * width + x) * 4
      const brightness = luminance(detail, i)
      const softTone = luminance(softDetail, i)
      const localDetail = brightness - softTone
      const sharpened = brightness + 0.24 * localDetail
      const body = clampUnit((silhouette[i + 3] / 255 - 0.09) / 0.16)
        * clampUnit((edge[i + 3] / 255 - 0.025) / 0.105)
      const hair = head * clampUnit(Math.min(x - left[y], right[y] - x, y - top[x]) / 16)
      const edgeStrength = clampUnit(edge[i + 3] / (255 * 0.22))
      const coverage = Math.max(body, hair) * (0.91 + 0.09 * edgeStrength)
      const tone = clampUnit((sharpened - 0.015) / 0.74)
      const shadow = coverage * (1 - 0.95 * tone) ** 1.25
      const outline = Math.max(source[i + 3] / 255 * 0.48, brightness * 0.42) * (1 - coverage)
      dotDensity[i / 4] = Math.max(shadow, outline)

      // Carry fine edges into the continuous tones beneath the moving dots.
      const baseTone = clampUnit((brightness + 0.04 * localDetail - 0.015) / 0.72)
      const shade = coverage * (1 - 0.95 * baseTone) ** 1.25
      shading.data[i] = 39
      shading.data[i + 1] = 44
      shading.data[i + 2] = 52
      shading.data[i + 3] = 255 * 0.72 * shade
    }
  }

  context.putImageData(shading, 0, 0)
  for (let y = 1; y < height - 1; y += dotSpacing) {
    for (let x = 1; x < width - 1; x += dotSpacing) {
      const offset = y * width + x
      const density = dotDensity[offset]
      if (density < 0.025) continue

      const hash = Math.imul(x, 73856093) ^ Math.imul(y, 19349663)
      const seed = Math.imul(hash ^ (hash >>> 16), 16777619) >>> 0
      const offsetX = (seed & 65535) / 65535 - 0.5
      const offsetY = (seed >>> 16) / 65535 - 0.5
      const i = offset * 4
      context.fillStyle = y > height * 0.75 && source[i + 2] > source[i] ? blueInk : ink
      context.globalAlpha = 0.55 * (0.32 + 0.68 * density)
      context.beginPath()
      context.arc(x + offsetX * 1.4, y + offsetY * 1.4, 0.13 + 1.34 * Math.sqrt(density), 0, Math.PI * 2)
      context.fill()
    }
  }

  return canvas.toDataURL('image/png')
}
