import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useTranslation } from 'react-i18next'
import {
  LayoutDashboard, Radio, BarChart3, Brain, Users, Gamepad2,
  FileText, Shield, Settings, LogOut
} from 'lucide-react'
import './Sidebar.css'

const navItems = [
  { path: '/app', icon: LayoutDashboard, labelKey: 'dashboard' },
  { path: '/app/monitoring', icon: Radio, labelKey: 'live_monitoring' },
  { path: '/app/analytics', icon: BarChart3, labelKey: 'analytics' },
  { path: '/app/explainability', icon: Brain, labelKey: 'explainability' },
  { path: '/app/swarm', icon: Users, labelKey: 'swarm_control' },
  { path: '/app/simulation', icon: Gamepad2, labelKey: 'simulation' },
  { path: '/app/reports', icon: FileText, labelKey: 'reports' },
  { path: '/app/security', icon: Shield, labelKey: 'security' },
  { path: '/app/settings', icon: Settings, labelKey: 'settings' },
]

export default function Sidebar() {
  const { t } = useTranslation()
  const { logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <aside className="sidebar glass-strong">
      <div className="sidebar-header">
        <div className="logo">
          <span className="logo-icon">🛰</span>
          <span className="logo-text">AI Aerial</span>
        </div>
      </div>
      <nav className="sidebar-nav">
        {navItems.map(({ path, icon: Icon, labelKey }) => (
          <NavLink
            key={path}
            to={path}
            end={path === '/app'}
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            <Icon size={20} />
            <span>{t(labelKey)}</span>
          </NavLink>
        ))}
      </nav>
      <div className="sidebar-footer">
        <button className="nav-item logout-btn" onClick={handleLogout}>
          <LogOut size={20} />
          <span>{t('logout')}</span>
        </button>
      </div>
    </aside>
  )
}
