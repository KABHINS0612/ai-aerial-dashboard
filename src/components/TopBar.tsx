import { useTranslation } from 'react-i18next'
import { useLocation } from 'react-router-dom'
import WeatherWidget from './WeatherWidget'
import LanguageToggle from './LanguageToggle'
import VoiceCommand from './VoiceCommand'
import SMSAlertPreview from './SMSAlertPreview'
import ButtonColorPicker from './ButtonColorPicker'
import './TopBar.css'

const routeTitles: Record<string, string> = {
  '/app': 'dashboard',
  '/app/monitoring': 'live_monitoring',
  '/app/analytics': 'analytics',
  '/app/explainability': 'explainability',
  '/app/swarm': 'swarm_control',
  '/app/simulation': 'simulation',
  '/app/reports': 'reports',
  '/app/security': 'security',
  '/app/settings': 'settings',
}

export default function TopBar() {
  const { t } = useTranslation()
  const location = useLocation()
  const titleKey = routeTitles[location.pathname] || 'dashboard'

  return (
    <header className="topbar glass">
      <div className="topbar-left">
        <h1 className="page-title">{t(titleKey)}</h1>
      </div>
      <div className="topbar-right">
        <WeatherWidget />
        <SMSAlertPreview />
        <ButtonColorPicker />
        <LanguageToggle />
        <VoiceCommand />
      </div>
    </header>
  )
}
