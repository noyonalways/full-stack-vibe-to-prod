import { createFileRoute, Link } from '@tanstack/react-router'
import { Outlet } from '@tanstack/react-router'
import AppSidebar from '../shared/AppSidebar'

export const Route = createFileRoute('/app')({
  component: AppLayoutComponent,
  notFoundComponent: AppNotFoundPage,
})

function AppLayoutComponent() {
  return (
    <div className='flex h-screen'>
      <AppSidebar />
      <main className='flex-1 p-8'>
        <Outlet />
      </main>
    </div>
  )
}

function AppNotFoundPage() {
  return (
    <div className='flex flex-col items-center justify-center h-screen'>
      <h1 className='text-4xl font-bold'>404</h1>
      <p className='text-lg'> App page not found</p>
      <Link to="/app" className='text-blue-500 hover:text-blue-700'>Go to home</Link>
    </div>
  )
}