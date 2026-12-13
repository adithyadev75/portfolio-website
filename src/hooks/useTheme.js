import { useEffect, useLayoutEffect, useState } from 'react'

const themeKey = 'portfolio-theme'

export function useTheme() {
  const root = document.documentElement
  const [theme, setTheme] = useState(() => root.dataset.theme === 'light' ? 'light' : 'dark')

  useLayoutEffect(() => {
    root.dataset.theme = theme
  }, [root, theme])

  useEffect(() => {
    function restoreTheme(event) {
      if (!event.persisted) return

      try {
        setTheme(sessionStorage.getItem(themeKey) === 'light' ? 'light' : 'dark')
      } catch {
        // Keep the current theme when browser storage is unavailable.
      }
    }

    window.addEventListener('pageshow', restoreTheme)
    return () => window.removeEventListener('pageshow', restoreTheme)
  }, [])

  function toggleTheme() {
    const nextTheme = theme === 'light' ? 'dark' : 'light'
    setTheme(nextTheme)

    try {
      sessionStorage.setItem(themeKey, nextTheme)
    } catch {
      // The toggle still works on this page without browser storage.
    }
  }

  return [theme, toggleTheme]
}
