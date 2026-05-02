import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import TopBar from './TopBar'
import './Layout.css'

export default function Layout() {
  return (
    <div className="layout">
      <Sidebar />
      <main className="main-content">
        <TopBar />
        <div className="content-area">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
