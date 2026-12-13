// The supplied portrait is printed on a near-white blue paper tone.
const paper = [240, 246, 252]

export function removePortraitPaper(image, width, height) {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const context = canvas.getContext('2d', { willReadFrequently: true })
  if (!context) return null

  context.drawImage(image, 0, 0, width, height)
  const frame = context.getImageData(0, 0, width, height)
  const { data } = frame
  const [red, green, blue] = paper

  for (let i = 0; i < data.length; i += 4) {
    const paperFraction = Math.min(1, data[i] / red, data[i + 1] / green, data[i + 2] / blue)
    const opacity = 1 - paperFraction
    data[i + 3] *= opacity
    if (!opacity) continue

    // Remove the paper contribution from partially covered pixels to retain the colored dots.
    data[i] = (data[i] - red * paperFraction) / opacity
    data[i + 1] = (data[i + 1] - green * paperFraction) / opacity
    data[i + 2] = (data[i + 2] - blue * paperFraction) / opacity
  }

  context.putImageData(frame, 0, 0)
  return canvas.toDataURL('image/png')
}
