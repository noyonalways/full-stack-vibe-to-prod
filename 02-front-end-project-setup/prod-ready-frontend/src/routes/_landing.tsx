import { Outlet, createFileRoute } from '@tanstack/react-router'
import LandingFooter from '../shared/LandingFooter'
import LandingHeader from '../shared/LandingHeader'

export const Route = createFileRoute('/_landing')({
  component: LandingLayout,
})

function LandingLayout() {
  return (
    <div className='min-h-screen flex flex-col justify-between'>
      <LandingHeader />
      <main className='flex-1 p-8'>
        <Outlet />
      </main>
      <LandingFooter />
    </div>
  )
} 