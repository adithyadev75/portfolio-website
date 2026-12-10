import { useEffect, useRef } from 'react'
import './CustomCursor.css'

export default function CustomCursor() {
  const cursorRef = useRef(null)

  useEffect(() => {
    const cursor = cursorRef.current
    const root = document.documentElement
    const mouseInput = window.matchMedia('(hover: hover) and (pointer: fine)')
    let frameId = null
    let x = 0
    let y = 0

    function hideCursor() {
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId)
        frameId = null
      }
      root.classList.remove('custom-cursor-active')
    }

    function renderCursor() {
      frameId = null
      cursor.style.transform = `translate3d(${x}px, ${y}px, 0)`
      root.classList.add('custom-cursor-active')
    }

    function handlePointerMove(event) {
      if (!mouseInput.matches || event.pointerType !== 'mouse') {
        hideCursor()
        return
      }

      x = event.clientX
      y = event.clientY
      if (frameId === null) {
        frameId = window.requestAnimationFrame(renderCursor)
      }
    }

    function handlePointerDown(event) {
      if (event.pointerType !== 'mouse') hideCursor()
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    window.addEventListener('pointerdown', handlePointerDown, { passive: true })
    root.addEventListener('pointerleave', hideCursor)
    window.addEventListener('blur', hideCursor)
    mouseInput.addEventListener('change', hideCursor)

    return () => {
      hideCursor()
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerdown', handlePointerDown)
      root.removeEventListener('pointerleave', hideCursor)
      window.removeEventListener('blur', hideCursor)
      mouseInput.removeEventListener('change', hideCursor)
    }
  }, [])

  return <div ref={cursorRef} className="custom-cursor" aria-hidden="true" />
}
