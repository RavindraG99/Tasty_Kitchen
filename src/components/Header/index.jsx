import {useState} from 'react'
import {Link, useLocation, useNavigate} from 'react-router-dom'
import Cookies from 'js-cookie'
import {GiHamburgerMenu} from 'react-icons/gi'
import {AiFillCloseCircle} from 'react-icons/ai'
import './index.css'

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  const onClickLogout = () => {
    Cookies.remove('jwt_token')
    navigate('/login', {replace: true})
  }

  const isHomeActive = location.pathname === '/'
  const isCartActive = location.pathname === '/cart'

  return (
    <header className="header-wrapper">
      <nav className="navbar-container">
        <Link to="/" className="navbar-brand-link">
          <img
            src="/images/logo.svg"
            alt="website logo"
            className="navbar-logo-img"
          />
          <span className="navbar-brand-title">Tasty Kitchens</span>
        </Link>

        <div className="navbar-desktop-links">
          <ul className="navbar-links-list">
            <li>
              <Link
                to="/"
                className={`navbar-nav-link ${
                  isHomeActive ? 'active-nav-link' : ''
                }`}
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/cart"
                className={`navbar-nav-link ${
                  isCartActive ? 'active-nav-link' : ''
                }`}
              >
                Cart
              </Link>
            </li>
          </ul>
          <button
            type="button"
            className="logout-desktop-btn"
            onClick={onClickLogout}
          >
            Logout
          </button>
        </div>

        <button
          type="button"
          className="hamburger-menu-btn"
          onClick={() => setIsMobileMenuOpen(prev => !prev)}
          aria-label="Toggle navigation menu"
        >
          <GiHamburgerMenu size={24} color="#183b56" />
        </button>
      </nav>

      {isMobileMenuOpen && (
        <div className="mobile-menu-drawer">
          <ul className="mobile-links-list">
            <li>
              <Link
                to="/"
                className={`navbar-nav-link ${
                  isHomeActive ? 'active-nav-link' : ''
                }`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/cart"
                className={`navbar-nav-link ${
                  isCartActive ? 'active-nav-link' : ''
                }`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Cart
              </Link>
            </li>
            <li>
              <button
                type="button"
                className="logout-desktop-btn"
                onClick={onClickLogout}
              >
                Logout
              </button>
            </li>
          </ul>
          <button
            type="button"
            className="mobile-close-btn"
            onClick={() => setIsMobileMenuOpen(false)}
            aria-label="Close navigation menu"
          >
            <AiFillCloseCircle size={24} color="#334155" />
          </button>
        </div>
      )}
    </header>
  )
}

export default Header
