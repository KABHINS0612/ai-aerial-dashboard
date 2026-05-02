import { useTheme } from '../contexts/ThemeContext'
import { MapPin, Bell, Brain, Sun, Moon } from 'lucide-react'
import './Settings.css'

export default function Settings() {
  const { theme, toggleTheme } = useTheme()

  return (
    <div className="settings-page">
      <h1 className="page-header">Settings</h1>
      
      <div className="settings-sections">
        <div className="settings-card glass">
          <h3><MapPin size={22} /> Geo-Fencing Setup</h3>
          <div className="setting-row">
            <label>No-fly zone radius (km)</label>
            <input type="number" defaultValue={5} min={1} max={50} />
          </div>
          <div className="setting-row">
            <label>Max altitude (m)</label>
            <input type="number" defaultValue={120} min={50} max={400} />
          </div>
        </div>

        <div className="settings-card glass">
          <h3><Bell size={22} /> Alert Sensitivity</h3>
          <div className="setting-row">
            <label>Sensitivity Level</label>
            <input type="range" min="1" max="10" defaultValue={6} className="slider" />
          </div>
          <span className="slider-labels">Low ← → High</span>
        </div>

        <div className="settings-card glass">
          <h3><Brain size={22} /> AI Mode Selection</h3>
          <div className="mode-options">
            {['Urban', 'Forest', 'Disaster'].map((mode) => (
              <label key={mode} className="mode-option">
                <input type="radio" name="aiMode" value={mode} defaultChecked={mode === 'Urban'} />
                <span>{mode}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="settings-card glass">
          <h3>Theme Mode</h3>
          <div className="theme-toggle">
            <button
              className={`theme-btn ${theme === 'dark' ? 'active' : ''}`}
              onClick={() => theme !== 'dark' && toggleTheme()}
            >
              <Moon size={20} />
              Dark
            </button>
            <button
              className={`theme-btn ${theme === 'light' ? 'active' : ''}`}
              onClick={() => theme !== 'light' && toggleTheme()}
            >
              <Sun size={20} />
              Light
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
