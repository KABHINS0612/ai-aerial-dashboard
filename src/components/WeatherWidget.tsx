import { Cloud, Thermometer, Wind } from 'lucide-react'
import './WeatherWidget.css'

export default function WeatherWidget() {
  return (
    <div className="weather-widget glass">
      <div className="weather-header">
        <Cloud size={20} className="weather-icon" />
        <span>Live Weather</span>
      </div>
      <div className="weather-data">
        <div className="weather-item">
          <Thermometer size={16} />
          <span>28°C</span>
        </div>
        <div className="weather-item">
          <Wind size={16} />
          <span>12 km/h</span>
        </div>
      </div>
    </div>
  )
}
