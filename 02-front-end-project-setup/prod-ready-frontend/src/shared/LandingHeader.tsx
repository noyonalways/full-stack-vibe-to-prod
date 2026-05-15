import { Link, useRouterState } from '@tanstack/react-router'
import { useState, useEffect } from 'react'

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
]

const LandingHeader = () => {
  const { location } = useRouterState()
  const [darkMode, setDarkMode] = useState(() =>
    window.matchMedia &&
    window.matchMedia('(prefers-color-scheme: dark)').matches
      ? true
      : false
  )

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  return (
    <header className="px-8 py-4 flex items-center justify-between bg-white text-neutral-900 border-b border-gray-200 dark:bg-neutral-900 dark:text-neutral-100">
      <div className="font-bold text-2xl">ProdReady</div>
      <nav className="flex gap-6">
        {navLinks.map((link) => {
          const isActive =
            (location.pathname === '/' && link.to === '/') ||
            (link.to !== '/' && location.pathname.startsWith(link.to))
          return (
            <Link
              key={link.to}
              to={link.to}
              className={`px-0.5 pb-0.5 transition-colors border-b-2 ${
                isActive
                  ? 'text-sky-500 border-sky-500 font-bold'
                  : 'border-transparent font-normal hover:text-sky-500 hover:border-sky-400'
              } text-base no-underline`}
            >
              {link.label}
            </Link>
          )
        })}
      </nav>
      <button
        aria-label="Toggle dark mode"
        onClick={() => setDarkMode((m) => !m)}
        className="ml-8 border-none bg-transparent cursor-pointer text-xl"
        title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
        type="button"
      >
        {darkMode ? '🌙' : '☀️'}
      </button>
    </header>
  )
}

export default LandingHeader