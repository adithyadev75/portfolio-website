import { useEffect, useState } from 'react'

const themeKey = 'portfolio-theme'

export default function ThemeToggle() {
  const root = document.documentElement
  const [theme, setTheme] = useState(() => root.dataset.theme === 'light' ? 'light' : 'dark')
  const isLight = theme === 'light'
  const label = isLight ? 'Switch to dark mode' : 'Switch to light mode'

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
    const nextTheme = isLight ? 'dark' : 'light'
    root.dataset.theme = nextTheme
    setTheme(nextTheme)
    try {
      localStorage.setItem(themeKey, nextTheme)
    } catch {
      // The toggle still works on this page without browser storage.
    }
  }

  return (
    <button className="navbar__theme" type="button" aria-label={label} title={label} onClick={toggleTheme}>
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {isLight ? (
          <path d="M20.5 15a8.8 8.8 0 0 1-11.6-11.5A8.8 8.8 0 1 0 20.5 15Z" />
        ) : (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
          </>
        )}
      </svg>
    </button>
  )
}
