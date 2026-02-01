import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { clearAuthentication } from '../config/auth'
import ThemeToggle from './ThemeToggle'

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'Question 1', href: '/question-1' },
  { name: 'Question 2', href: '/question-2' },
  { name: 'Question 3', href: '/question-3' },
]

export default function Header({ onLogout }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleLogout = () => {
    clearAuthentication()
    if (onLogout) onLogout()
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-tempo-gray-200 dark:border-tempo-gray-800 bg-white/80 dark:bg-tempo-black/80 backdrop-blur-lg">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-tempo-black dark:bg-white flex items-center justify-center">
                <span className="text-white dark:text-tempo-black font-bold text-lg">T</span>
              </div>
              <span className="font-semibold text-lg text-tempo-gray-900 dark:text-white">
                Tempo Interview
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:gap-1">
            {navigation.map((item) => (
              <NavLink
                key={item.name}
                to={item.href}
                className={({ isActive }) =>
                  isActive ? 'nav-link-active' : 'nav-link'
                }
              >
                {item.name}
              </NavLink>
            ))}
          </div>

          {/* Right side actions */}
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <button
              onClick={handleLogout}
              className="hidden md:inline-flex text-sm text-tempo-gray-500 dark:text-tempo-gray-400 hover:text-tempo-gray-700 dark:hover:text-tempo-gray-200 transition-colors px-3 py-2"
              aria-label="Logout"
            >
              Logout
            </button>

            {/* Mobile menu button */}
            <button
              type="button"
              className="md:hidden p-2 rounded-lg text-tempo-gray-600 dark:text-tempo-gray-400 hover:bg-tempo-gray-100 dark:hover:bg-tempo-gray-800"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 animate-fade-in">
            <div className="flex flex-col gap-1">
              {navigation.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    isActive ? 'nav-link-active' : 'nav-link'
                  }
                >
                  {item.name}
                </NavLink>
              ))}
              <button
                onClick={handleLogout}
                className="text-left nav-link text-tempo-error"
              >
                Logout
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
