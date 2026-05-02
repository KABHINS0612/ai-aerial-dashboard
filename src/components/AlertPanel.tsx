import { useTranslation } from 'react-i18next'
import { AlertTriangle, MapPin, Clock } from 'lucide-react'
import './AlertPanel.css'

const alerts = [
  { level: 'high', time: '14:32:15', coords: '12.9716° N, 77.5946° E', reason: 'Unauthorized activity detected' },
  { level: 'medium', time: '14:28:42', coords: '12.9680° N, 77.5910° E', reason: 'Crowd density above threshold' },
  { level: 'safe', time: '14:25:10', coords: '12.9650° N, 77.5880° E', reason: 'Zone cleared' },
]

export default function AlertPanel() {
  const { t } = useTranslation()

  return (
    <div className="alert-panel glass">
      <h3>AI Alert & Risk Panel</h3>
      <div className="alert-list">
        {alerts.map((alert, i) => (
          <div key={i} className={`alert-card ${alert.level}`}>
            <div className="alert-header">
              <span className={`alert-badge ${alert.level}`}>
                {alert.level === 'high' && '🔴'}
                {alert.level === 'medium' && '🟡'}
                {alert.level === 'safe' && '🟢'}
                {' '}{alert.level === 'high' ? t('high_risk') : alert.level === 'medium' ? t('medium_alert') : t('safe_zone')}
              </span>
            </div>
            <div className="alert-details">
              <span><Clock size={12} /> {alert.time}</span>
              <span><MapPin size={12} /> {alert.coords}</span>
            </div>
            <p className="alert-reason">{alert.reason}</p>
            <button className="view-details-btn">{t('view_details')}</button>
          </div>
        ))}
      </div>
    </div>
  )
}
