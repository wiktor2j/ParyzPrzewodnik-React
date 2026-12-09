import { useState } from 'react'
import './Header.css'

function Header({ darkMode, onToggleDarkMode }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const handleCloseMenu = () => {
    setIsMenuOpen(false)
  }

  return (
    <header className="site-header" id="top">
      <div className="container nav-container">
        <a href="#top" className="logo" aria-label="Strona główna - Paryż Przewodnik">
          Paryż<span>Przewodnik</span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-expanded={isMenuOpen}
          aria-label="Otwórz lub zamknij menu nawigacyjne"
          onClick={() => setIsMenuOpen((prev) => !prev)}
        >
          <span className="hamburger-bar"></span>
          <span className="hamburger-bar"></span>
          <span className="hamburger-bar"></span>
        </button>

        <nav className={`main-nav ${isMenuOpen ? 'active' : ''}`} aria-label="Główna nawigacja">
          <ul className="nav-list">
            <li>
              <a href="#o-paryzu" className="nav-link" onClick={handleCloseMenu}>
                O mieście
              </a>
            </li>
            <li>
              <a href="#atrakcje" className="nav-link" onClick={handleCloseMenu}>
                Atrakcje
              </a>
            </li>
            <li>
              <a href="#ciekawostki" className="nav-link" onClick={handleCloseMenu}>
                Ciekawostki i FAQ
              </a>
            </li>
            <li>
              <a href="#quiz" className="nav-link" onClick={handleCloseMenu}>
                Quiz
              </a>
            </li>
            <li>
              <button
                className="theme-btn"
                type="button"
                aria-label="Zmień motyw kolorystyczny"
                onClick={onToggleDarkMode}
              >
                {darkMode ? 'Tryb jasny' : 'Tryb ciemny'}
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Header