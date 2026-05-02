import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Radio, BarChart3, Brain, Users, Gamepad2, Shield,
  Activity, AlertTriangle, CheckCircle
} from 'lucide-react'
import './Dashboard.css'

const quickStats = [
  { label: 'Active Drones', value: '5', icon: Radio, color: 'green' },
  { label: 'Alerts Today', value: '3', icon: AlertTriangle, color: 'yellow' },
  { label: 'Missions Completed', value: '12', icon: CheckCircle, color: 'blue' },
]

const quickLinks = [
  { path: '/app/monitoring', icon: Radio, label: 'Live Monitoring' },
  { path: '/app/analytics', icon: BarChart3, label: 'Analytics' },
  { path: '/app/explainability', icon: Brain, label: 'AI Explainability' },
  { path: '/app/swarm', icon: Users, label: 'Swarm Control' },
  { path: '/app/simulation', icon: Gamepad2, label: 'Simulation' },
  { path: '/app/security', icon: Shield, label: 'Security' },
]

export default function Dashboard() {
  return (
    <div className="dashboard-page">
      <h1 className="page-header">Control Center</h1>
      
      <div className="stats-grid">
        {quickStats.map(({ label, value, icon: Icon, color }, i) => (
          <motion.div
            key={label}
            className="stat-card glass"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Icon size={28} className={`stat-icon ${color}`} />
            <div>
              <span className="stat-value">{value}</span>
              <span className="stat-label">{label}</span>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="quick-links">
        <h2>Quick Access</h2>
        <div className="links-grid">
          {quickLinks.map(({ path, icon: Icon, label }, i) => (
            <Link key={path} to={path}>
              <motion.div
                className="link-card glass"
                whileHover={{ scale: 1.02, y: -4 }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 + i * 0.05 }}
              >
                <Icon size={32} />
                <span>{label}</span>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>

      <div className="recent-alerts glass">
        <h2>Recent Alerts</h2>
        <div className="alert-list">
          <div className="alert-item high">
            <Activity size={20} />
            <div>
              <strong>High Risk</strong> - Zone A3, Unauthorized activity detected
            </div>
          </div>
          <div className="alert-item medium">
            <AlertTriangle size={20} />
            <div>
              <strong>Medium</strong> - Drone 2 battery below 30%
            </div>
          </div>
          <div className="alert-item safe">
            <CheckCircle size={20} />
            <div>
              <strong>Safe</strong> - All zones clear
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
