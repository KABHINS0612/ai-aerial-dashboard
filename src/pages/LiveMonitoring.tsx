import { useState } from 'react'
import { motion } from 'framer-motion'
import { Battery, Signal, Radio, AlertTriangle } from 'lucide-react'
import AlertPanel from '../components/AlertPanel'
import './LiveMonitoring.css'

const drones = [
  { id: 1, name: 'Drone 1', battery: 87, signal: 95, status: 'Active' },
  { id: 2, name: 'Drone 2', battery: 45, signal: 78, status: 'Returning' },
  { id: 3, name: 'Drone 3', battery: 92, signal: 99, status: 'Active' },
  { id: 4, name: 'Drone 4', battery: 100, signal: 88, status: 'Idle' },
]

export default function LiveMonitoring() {
  const [selectedDrone, setSelectedDrone] = useState(1)

  return (
    <div className="monitoring-page">
      <h1 className="page-header">Live Drone Monitoring</h1>
      
      <div className="monitoring-layout">
        <aside className="drone-list glass">
          <h3>Drone Fleet</h3>
          {drones.map((drone) => (
            <motion.div
              key={drone.id}
              className={`drone-card ${selectedDrone === drone.id ? 'selected' : ''}`}
              onClick={() => setSelectedDrone(drone.id)}
              whileHover={{ x: 4 }}
            >
              <div className="drone-header">
                <Radio size={20} />
                <span>{drone.name}</span>
              </div>
              <div className="drone-stats">
                <span><Battery size={14} /> {drone.battery}%</span>
                <span><Signal size={14} /> {drone.signal}%</span>
              </div>
              <span className={`status-badge ${drone.status.toLowerCase()}`}>
                {drone.status}
              </span>
            </motion.div>
          ))}
        </aside>

        <div className="map-section glass">
          <h3>Satellite Map View</h3>
          <div className="map-container">
            <div className="map-view">
              <div className="map-grid" />
              <div className="no-fly-zone" />
              <div className="heatmap-layer" />
              {drones.map((d) => (
                <motion.div
                  key={d.id}
                  className={`drone-marker ${selectedDrone === d.id ? 'active' : ''}`}
                  style={{ left: `${20 + d.id * 15}%`, top: `${30 + (d.id % 3) * 15}%` }}
                  animate={selectedDrone === d.id ? { scale: [1, 1.2, 1] } : {}}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              ))}
              <div className="route-line" />
            </div>
          </div>
        </div>

        <aside className="right-panel">
          <div className="camera-feed glass">
            <h3>Live Camera Feed</h3>
            <div className="feed-placeholder">
              <div className="feed-overlay">
                <span>Drone {selectedDrone} - Live View</span>
                <div className="scan-line" />
              </div>
            </div>
          </div>
          <AlertPanel />
        </aside>
      </div>
    </div>
  )
}
