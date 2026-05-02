import { Shield, Lock, FileText, AlertTriangle, UserCog } from 'lucide-react'
import './Security.css'

const logEntries = [
  { time: '14:32:15', action: 'Data encrypted', status: 'success' },
  { time: '14:28:42', action: 'Anomaly detected - Zone A3', status: 'warning' },
  { time: '14:25:10', action: 'Admin login', status: 'success' },
  { time: '14:20:00', action: 'Backup completed', status: 'success' },
]

export default function Security() {
  return (
    <div className="security-page">
      <h1 className="page-header">Security & Data Panel</h1>
      
      <div className="security-grid">
        <div className="security-card glass">
          <div className="card-header">
            <Lock size={28} />
            <h3>Encrypted Data Status</h3>
          </div>
          <div className="status-badge success">
            <Shield size={20} />
            All data encrypted (AES-256)
          </div>
        </div>

        <div className="security-card glass">
          <div className="card-header">
            <FileText size={28} />
            <h3>Data Log History</h3>
          </div>
          <div className="log-list">
            {logEntries.map((entry, i) => (
              <div key={i} className={`log-entry ${entry.status}`}>
                <span className="log-time">{entry.time}</span>
                <span className="log-action">{entry.action}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="security-card glass full-width">
          <div className="card-header">
            <AlertTriangle size={28} />
            <h3>AI Anomaly Detection</h3>
          </div>
          <div className="anomaly-status">
            <div className="anomaly-item">
              <span className="dot warning" />
              <span>1 anomaly flagged in last 24h - Zone A3 crowd density</span>
            </div>
            <p className="anomaly-note">All anomalies are logged and reviewed by the system.</p>
          </div>
        </div>

        <div className="security-card glass">
          <div className="card-header">
            <UserCog size={28} />
            <h3>Admin Access Control</h3>
          </div>
          <div className="admin-controls">
            <div className="control-item">
              <span>Role-based access</span>
              <span className="status-ok">Active</span>
            </div>
            <div className="control-item">
              <span>2FA</span>
              <span className="status-ok">Enabled</span>
            </div>
            <div className="control-item">
              <span>Session timeout</span>
              <span>30 min</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
