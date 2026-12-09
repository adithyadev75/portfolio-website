export function preventMissingFragment(event) {
  const targetId = event.currentTarget.hash.slice(1)
  if (document.getElementById(targetId)) return false

  event.preventDefault()
  return true
}
