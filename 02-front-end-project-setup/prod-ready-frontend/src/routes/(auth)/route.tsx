import { createFileRoute, Link, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/(auth)')({
  component: RouteComponent,
  notFoundComponent: AuthNotFoundPage,
})

function RouteComponent() {
  return (
    <>
      <h1 >Auth Header</h1>
      <main className='flex-1'>
        <Outlet />
      </main>
      <h1>Auth Footer</h1>
    </>
  )
}


function AuthNotFoundPage() {
  return (
    <div className='flex flex-col items-center justify-center h-screen'>
      <h1 className='text-4xl font-bold'>404</h1>
      <p className='text-lg'>Auth page not found</p>
      <Link to="/auth" className='text-blue-500 hover:text-blue-700'>Go to home</Link>
    </div>
  )
}