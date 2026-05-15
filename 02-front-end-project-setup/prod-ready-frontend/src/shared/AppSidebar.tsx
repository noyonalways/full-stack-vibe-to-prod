import { Link, useRouterState } from '@tanstack/react-router'
import { useState } from 'react'

const sidebarLinks = [
  { to: '/app/dashboard', label: 'Dashboard' },
  { to: '/app/settings', label: 'Settings' },
]

const AppSidebar = () => {
  const { location } = useRouterState()
  const [collapsed, setCollapsed] = useState(false)

  return (
    <aside
      className={`h-screen flex flex-col bg-white dark:bg-neutral-900 border-r border-gray-200 dark:border-neutral-800 transition-all duration-300 dark:text-white
        ${collapsed ? 'w-16' : 'w-56'}
      `}
    >
      <div className="flex items-center justify-between px-4 py-4 border-b border-gray-100 dark:border-neutral-800">
        <span className={`font-bold text-lg transition-all ${collapsed ? 'hidden' : 'block'}`}>
          App Menu
        </span>
        <button
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          onClick={() => setCollapsed((prev) => !prev)}
          className="border-none bg-transparent cursor-pointer text-xl"
          type="button"
        >
          {collapsed ? '➡️' : '⬅️'}
        </button>
      </div>
      <nav className="flex-1 flex flex-col gap-2 pt-4">
        {sidebarLinks.map((link) => {
          const isActive =
            link.to !== '/app'
              ? location.pathname.startsWith(link.to)
              : location.pathname === link.to
          return (
            <Link
              key={link.to}
              to={link.to}
              className={`flex items-center gap-3 px-4 py-2 rounded transition-colors
                ${
                  isActive
                    ? 'bg-sky-100 text-sky-600 dark:bg-sky-900 dark:text-sky-200 font-semibold'
                    : 'text-neutral-700 hover:bg-sky-50 dark:text-neutral-200 dark:hover:bg-neutral-800'
                }
                ${collapsed ? 'justify-center px-0' : ''}
              `}
              title={link.label}
            >
              {/* Optionally could add icons here for a real app */}
              <span className={collapsed ? 'sr-only' : ''}>{link.label}</span>
            </Link>
          )
        })}
      </nav>
      <div className={`p-4 text-xs text-neutral-400 dark:text-neutral-500 ${collapsed ? 'hidden' : 'block'}`}>
        &copy; {new Date().getFullYear()} ProdReady
      </div>
    </aside>
  )
}

export default AppSidebar