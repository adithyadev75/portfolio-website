import { useEffect, useState } from 'react'

const themeKey = 'portfolio-theme'

export function useTheme() {
  const root = document.documentElement
  const [theme, setTheme] = useState(() => root.dataset.theme === 'light' ? 'light' : 'dark')

  useEffect(() => {
    function syncTheme() {
      try {
        const savedTheme = localStorage.getItem(themeKey) === 'light' ? 'light' : 'dark'
        root.dataset.theme = savedTheme
        setTheme(savedTheme)
      } catch {
        // Keep the current theme when browser storage is unavailable.
      }
    }

    function handleStorage(event) {
      if (event.key === themeKey || event.key === null) syncTheme()
    }

    function handlePageShow(event) {
      if (event.persisted) syncTheme()
    }

    window.addEventListener('storage', handleStorage)
    window.addEventListener('pageshow', handlePageShow)
    return () => {
      window.removeEventListener('storage', handleStorage)
      window.removeEventListener('pageshow', handlePageShow)
    }
  }, [root])

  function toggleTheme() {
    const nextTheme = theme === 'light' ? 'dark' : 'light'
    root.dataset.theme = nextTheme
    setTheme(nextTheme)
    try {
      localStorage.setItem(themeKey, nextTheme)
    } catch {
      // The toggle still works on this page without browser storage.
    }
  }

  return [theme, toggleTheme]
}
