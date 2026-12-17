import { useEffect, useState } from 'react'
import './SiteHeader.css'

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [headerHidden, setHeaderHidden] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  useEffect(() => {
    if (!menuOpen) return

    const scrollY = window.scrollY
    const body = document.body
    const previousStyles = {
      position: body.style.position,
      top: body.style.top,
      width: body.style.width,
      overflow: body.style.overflow,
    }

    body.style.position = 'fixed'
    body.style.top = `-${scrollY}px`
    body.style.width = '100%'
    body.style.overflow = 'hidden'

    return () => {
      body.style.position = previousStyles.position
      body.style.top = previousStyles.top
      body.style.width = previousStyles.width
      body.style.overflow = previousStyles.overflow
      window.scrollTo(0, scrollY)
    }
  }, [menuOpen])

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') closeMenu()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  useEffect(() => {
    let previousScrollY = window.scrollY

    const handleScroll = () => {
      if (window.innerWidth > 600 || menuOpen) {
        setHeaderHidden(false)
        previousScrollY = window.scrollY
        return
      }

      const currentScrollY = window.scrollY
      const difference = currentScrollY - previousScrollY

      if (currentScrollY <= 80) {
        setHeaderHidden(false)
      } else if (difference > 4) {
        setHeaderHidden(true)
      } else if (difference < -4) {
        setHeaderHidden(false)
      }

      previousScrollY = currentScrollY
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [menuOpen])

  return (
    <header
      className={`site-header${menuOpen ? ' menu-open' : ''}${headerHidden && !menuOpen ? ' scroll-hidden' : ''}`}
      id="home"
    >
      <a className="wordmark" href="#home" onClick={closeMenu}>CLINTON</a>

      <nav className="desktop-nav" aria-label="Main navigation">
        <a href="#work">The work</a>
        <a href="#approach">How I work</a>
        <a className="header-contact" href="#contact">Let's talk</a>
      </nav>

      <button
        className={`menu-toggle${menuOpen ? ' active' : ''}`}
        type="button"
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={menuOpen}
        aria-controls="mobile-navigation"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span />
        <span />
      </button>

      <div
        className={`mobile-menu${menuOpen ? ' is-open' : ''}`}
        id="mobile-navigation"
        aria-hidden={!menuOpen}
      >
        <nav aria-label="Mobile navigation">
          <a href="#work" tabIndex={menuOpen ? 0 : -1} onClick={closeMenu}>The work</a>
          <a href="#approach" tabIndex={menuOpen ? 0 : -1} onClick={closeMenu}>How I work</a>
          <a href="#contact" tabIndex={menuOpen ? 0 : -1} onClick={closeMenu}>Let's talk</a>
        </nav>
      </div>
    </header>
  )
}

export default SiteHeader