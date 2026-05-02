import { useState } from 'react'
import { motion } from 'framer-motion'
import { Users, Radio, Wifi, Zap, Shield } from 'lucide-react'
import './SwarmControl.css'

const swarmDrones = [
  { id: 1, zone: 'A1', battery: 87, comm: 'Strong', collision: 'Clear' },
  { id: 2, zone: 'A2', battery: 45, comm: 'Medium', collision: 'Clear' },
  { id: 3, zone: 'A3', battery: 92, comm: 'Strong', collision: 'Clear' },
  { id: 4, zone: 'A4', battery: 30, comm: 'Weak', collision: 'Clear', lowBattery: true },
]

export default function SwarmControl() {
  const [takeoverActive, setTakeoverActive] = useState(false)

  return (
    <div className="swarm-page">
      <h1 className="page-header">Swarm Control Panel</h1>
      
      <div className="swarm-layout">
        <div className="area-division glass">
          <h3>Area Auto-Division Map</h3>
          <div className="division-map">
            <div className="grid-cells">
              {['A1', 'A2', 'A3', 'A4'].map((zone, i) => (
                <motion.div
                  key={zone}
                  className="zone-cell"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <span className="zone-label">{zone}</span>
                  <span className="zone-drone">Drone {i + 1}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <div className="swarm-status glass">
          <h3>Swarm Status</h3>
          {swarmDrones.map((drone) => (
            <div key={drone.id} className={`drone-status-row ${drone.lowBattery ? 'low-battery' : ''}`}>
              <div className="drone-info">
                <Radio size={18} />
                <span>Drone {drone.id}</span>
                <span className="zone-badge">{drone.zone}</span>
              </div>
              <div className="drone-metrics">
                <span title="Battery"><Zap size={14} /> {drone.battery}%</span>
                <span title="Communication"><Wifi size={14} /> {drone.comm}</span>
                <span title="Collision"><Shield size={14} /> {drone.collision}</span>
              </div>
              {drone.lowBattery && (
                <div className="takeover-badge">
                  Auto Takeover Active
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="comm-panel glass">
        <h3>Drone-to-Drone Communication</h3>
        <div className="comm-grid">
          {swarmDrones.map((d1) =>
            swarmDrones.filter(d2 => d2.id > d1.id).map((d2) => (
              <div key={`${d1.id}-${d2.id}`} className="comm-link">
                <span>D{d1.id} ↔ D{d2.id}</span>
                <span className="comm-status active">Connected</span>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="collision-panel glass">
        <h3>Collision Detection Status</h3>
        <div className="collision-status">
          <Shield size={32} className="status-ok" />
          <div>
            <strong>All Clear</strong>
            <p>No collision risk detected. Minimum safe distance maintained between all drones.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
