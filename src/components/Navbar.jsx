import { useEffect, useRef, useState } from 'react'
import { preventMissingFragment } from '../utils/preventMissingFragment.js'
import ThemeToggle from './ThemeToggle.jsx'
import './Navbar.css'

const desktopMedia = '(min-width: 48rem)'

const navigation = [
  { label: 'About', href: '/about/', route: 'about' },
  { label: 'Work', href: '/work/', route: 'work' },
]

export default function Navbar({ page, theme, onThemeToggle }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const menuButton = useRef(null)

  useEffect(() => {
    const desktop = window.matchMedia(desktopMedia)

    function closeOnDesktop(event) {
      if (event.matches) setIsMenuOpen(false)
    }

    desktop.addEventListener('change', closeOnDesktop)
    return () => desktop.removeEventListener('change', closeOnDesktop)
  }, [])

  function handleNavigation(event) {
    const href = event.currentTarget.getAttribute('href')
    if (href.startsWith('#') && preventMissingFragment(event) && isMenuOpen) menuButton.current?.focus()

    setIsMenuOpen(false)
  }

  function handleMenuKeyDown(event) {
    if (!isMenuOpen || event.key !== 'Escape') return

    event.preventDefault()
    setIsMenuOpen(false)
    menuButton.current?.focus()
  }

  return (
    <header>
      <nav className="navbar section-container" aria-label="Primary" onKeyDown={handleMenuKeyDown}>
        <a className="navbar__logo" href={page === 'home' ? '#top' : '/'} aria-label="AD. — Adithya Dev home" onClick={handleNavigation}>
          AD<span>.</span>
        </a>

        <button
          ref={menuButton}
          className="navbar__toggle"
          type="button"
          aria-label={isMenuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={isMenuOpen}
          aria-controls="primary-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
            <path d={isMenuOpen ? 'm6 6 12 12M18 6 6 18' : 'M4 7h16M4 12h16M4 17h16'} />
          </svg>
        </button>

        <ul id="primary-navigation" className="navbar__links" data-open={isMenuOpen}>
          {navigation.map(({ label, href, route }) => (
            <li key={href}>
              <a
                className="navbar__link"
                href={href}
                aria-current={route === page ? 'page' : undefined}
                onClick={handleNavigation}
              >
                {label}
              </a>
            </li>
          ))}
          <li className="navbar__action">
            <a
              className="nav-button navbar__contact"
              href="/contact/"
              aria-current={page === 'contact' ? 'page' : undefined}
              onClick={handleNavigation}
            >
              Say Hi
              <svg className="navbar__arrow" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 12 12 4M5 4h7v7" />
              </svg>
            </a>
          </li>
        </ul>
        <ThemeToggle theme={theme} onToggle={onThemeToggle} />
      </nav>
    </header>
  )
}
