import type { User } from '../interfaces'
import AppNavBar from '../layouts/components/AppNavBar'
import NavigationTabs from './NavigationTabs'
import { Outlet } from 'react-router-dom'

export default function UserTree({user}: {user: User}) {
  return (
        <div className="bg-gray-50 text-gray-800">
      <AppNavBar />

      <div className="mt-10 py-3 max-w-6xl mx-auto px-3">
        <NavigationTabs />

        <div className="grid md:grid-cols-2 md:gap-3  min-h-[80dvh] max-h-[80dvh] l">
          <div>
            <Outlet />
          </div>
          <div>
            <h2>Vistit my profile</h2>
            <p>/{user.handle}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
