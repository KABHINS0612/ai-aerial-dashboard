import { Download, FileText, Calendar } from 'lucide-react'
import { Link } from 'react-router-dom'
import './Reports.css'

export default function Reports() {
  return (
    <div className="reports-page">
      <h1 className="page-header">Reports</h1>
      <div className="reports-content glass">
        <div className="reports-header">
          <FileText size={32} className="reports-icon" />
          <h2>Generate & Download Reports</h2>
          <p>Export mission data, analytics, and security logs as PDF reports.</p>
        </div>
        <div className="report-actions">
          <select className="date-filter glass">
            <option>Last 7 days</option>
            <option>Last 30 days</option>
            <option>Last 90 days</option>
          </select>
          <button className="download-btn glass">
            <Download size={20} />
            Download Report (PDF)
          </button>
        </div>
        <p className="reports-note">
          For detailed analytics and charts, visit the <Link to="/app/analytics">Analytics</Link> page.
        </p>
      </div>
    </div>
  )
}
