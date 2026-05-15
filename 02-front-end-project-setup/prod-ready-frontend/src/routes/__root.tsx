import { createRootRoute, Link, Outlet } from "@tanstack/react-router";

export const Route = createRootRoute({
  component: () => (
    <div className="flex flex-col min-h-screen bg-gray-50 text-gray-900 dark:bg-gray-900 dark:text-gray-100">
      <Header />
      <main className="flex-1 container mx-auto px-6 py-8">
        <div className="bg-white rounded-lg shadow-sm p-6 min-h-[60vh] dark:bg-gray-800 dark:text-gray-100">
          <Outlet />
        </div>
      </main>
      <Footer />
    </div>
  )
})

const Header = () => {
  return (
    <header className="bg-white shadow sticky top-0 z-20 dark:bg-gray-800 dark:shadow-lg">
      <div className="container mx-auto flex justify-between items-center px-6 py-4">
        <div className="flex items-center gap-3">
          <span className="inline-block bg-blue-600 rounded-full w-8 h-8 items-center justify-center text-white font-extrabold text-lg dark:bg-blue-500">
            PR
          </span>
          <h1 className="text-2xl font-bold tracking-tight">Prod Ready Frontend</h1>
        </div>
        <nav className="flex gap-6">
          <Link 
            to="/" 
            className="relative px-2 py-1 font-medium transition-colors duration-200 hover:text-blue-700 [&.active]:text-blue-600 [&.active]:after:absolute [&.active]:after:w-full [&.active]:after:left-0 [&.active]:after:-bottom-0.5 [&.active]:after:border-b-2 [&.active]:after:border-blue-600 dark:hover:text-blue-300 dark:[&.active]:text-blue-300 dark:[&.active]:after:border-blue-300"
          >
            Home
          </Link>
          <Link 
            to="/about" 
            className="relative px-2 py-1 font-medium transition-colors duration-200 hover:text-blue-700 [&.active]:text-blue-600 [&.active]:after:absolute [&.active]:after:w-full [&.active]:after:left-0 [&.active]:after:-bottom-0.5 [&.active]:after:border-b-2 [&.active]:after:border-blue-600 dark:hover:text-blue-300 dark:[&.active]:text-blue-300 dark:[&.active]:after:border-blue-300"
          >
            About
          </Link>
          <Link 
            to="/contact" 
            className="relative px-2 py-1 font-medium transition-colors duration-200 hover:text-blue-700 [&.active]:text-blue-600 [&.active]:after:absolute [&.active]:after:w-full [&.active]:after:left-0 [&.active]:after:-bottom-0.5 [&.active]:after:border-b-2 [&.active]:after:border-blue-600 dark:hover:text-blue-300 dark:[&.active]:text-blue-300 dark:[&.active]:after:border-blue-300"
          >
            Contact
          </Link>
        </nav>
      </div>
    </header>
  )
}

const Footer = () => {
  return (
    <footer className="bg-gray-100 mt-auto border-t border-gray-200 dark:bg-gray-900 dark:border-gray-800">
      <div className="container mx-auto flex justify-between items-center px-6 py-4 text-sm text-gray-500 dark:text-gray-400">
        <p>&copy; 2026 Prod Ready Frontend. All rights reserved.</p>
        <nav className="flex gap-4">
          <a
            href="https://github.com/noyonalways/full-stack-vibe-to-prod"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-500 transition-colors dark:hover:text-blue-300"
            aria-label="GitHub"
          >
            <svg fill="currentColor" viewBox="0 0 24 24" className="inline w-5 h-5">
              <path d="M12 .5C5.93.5.5 5.93.5 12c0 5.08 3.29 9.38 7.86 10.89.58.11.79-.25.79-.55 0-.27-.01-1.16-.02-2.11-3.2.69-3.88-1.35-3.88-1.35-.53-1.33-1.29-1.69-1.29-1.69-1.06-.72.08-.71.08-.71 1.18.08 1.8 1.22 1.8 1.22 1.04 1.79 2.73 1.27 3.4.97.11-.75.41-1.27.74-1.56-2.56-.29-5.26-1.28-5.26-5.7 0-1.26.45-2.29 1.2-3.1-.12-.29-.52-1.45.12-3.02 0 0 .98-.31 3.2 1.18a11.16 11.16 0 0 1 2.92-.39c.99.01 1.99.13 2.92.39 2.22-1.5 3.19-1.18 3.19-1.18.63 1.57.24 2.73.12 3.02.74.81 1.2 1.84 1.2 3.1 0 4.42-2.7 5.41-5.27 5.7.43.37.81 1.11.81 2.24 0 1.62-.01 2.92-.01 3.33 0 .3.21.67.8.55A10.51 10.51 0 0 0 23.5 12C23.5 5.93 18.07.5 12 .5z" />
            </svg>
          </a>
          <a
            href="mailto:support@prodreadyfrontend.com"
            className="hover:text-blue-500 transition-colors dark:hover:text-blue-300"
            aria-label="Contact Email"
          >
            Contact us
          </a>
        </nav>
      </div>
    </footer>
  )
}
