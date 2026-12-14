import TopBar from '@widgets/topbar/topbar-entry'
import { Outlet } from 'react-router-dom'

export default function Layout() {
  return (
    <>
      <TopBar />
      <Outlet />
    </>
  )
}
