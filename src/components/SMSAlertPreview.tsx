import { useState } from 'react'
import { MessageSquare } from 'lucide-react'
import './SMSAlertPreview.css'

export default function SMSAlertPreview() {
  const [expanded, setExpanded] = useState(false)

  return (
    <div className="sms-preview">
      <button
        className="sms-toggle glass"
        onClick={() => setExpanded(!expanded)}
        title="SMS Alert Integration"
      >
        <MessageSquare size={18} />
        <span>SMS Alerts</span>
      </button>
      {expanded && (
        <div className="sms-panel glass">
          <h4>SMS Alert Integration Preview</h4>
          <div className="sms-mock">
            <div className="sms-header">Alert from AI Aerial</div>
            <div className="sms-body">
              🔴 High Risk Alert: Zone A3 - Unauthorized activity detected. 
              Coordinates: 12.9716°N, 77.5946°E. Timestamp: 14:32:15
            </div>
          </div>
          <p className="sms-note">SMS alerts sent automatically for high-risk events</p>
        </div>
      )}
    </div>
  )
}
