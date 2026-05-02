import { useState } from 'react'
import { motion } from 'framer-motion'
import { Play, Droplets, Flame, Users, Sliders } from 'lucide-react'
import './Simulation.css'

const modes = [
  { id: 'flood', icon: Droplets, label: 'Flood Mode', desc: 'Simulate flood disaster response' },
  { id: 'fire', icon: Flame, label: 'Fire Mode', desc: 'Wildfire and urban fire scenarios' },
  { id: 'crowd', icon: Users, label: 'Crowd Panic Mode', desc: 'Mass gathering emergency response' },
]

export default function Simulation() {
  const [selectedMode, setSelectedMode] = useState<string | null>(null)
  const [running, setRunning] = useState(false)
  const [params, setParams] = useState({
    intensity: 50,
    duration: 2,
    droneCount: 4,
  })

  const startSimulation = () => {
    if (!selectedMode) return
    setRunning(true)
    setTimeout(() => setRunning(false), 120000) // 2 min
  }

  return (
    <div className="simulation-page">
      <h1 className="page-header">Simulation Mode</h1>
      
      <div className="simulation-content">
        <div className="mode-selection glass">
          <h3>Start Disaster Simulation</h3>
          <p className="mode-desc">Choose a scenario and run a 2-minute auto simulation</p>
          <div className="modes-grid">
            {modes.map(({ id, icon: Icon, label, desc }) => (
              <motion.div
                key={id}
                className={`mode-card ${selectedMode === id ? 'selected' : ''}`}
                onClick={() => setSelectedMode(id)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Icon size={40} />
                <h4>{label}</h4>
                <p>{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="params-panel glass">
          <h3><Sliders size={20} /> Adjust Parameters</h3>
          <div className="param-group">
            <label>Intensity</label>
            <input
              type="range"
              min="0"
              max="100"
              value={params.intensity}
              onChange={(e) => setParams({ ...params, intensity: +e.target.value })}
            />
            <span>{params.intensity}%</span>
          </div>
          <div className="param-group">
            <label>Duration (min)</label>
            <input
              type="range"
              min="1"
              max="5"
              value={params.duration}
              onChange={(e) => setParams({ ...params, duration: +e.target.value })}
            />
            <span>{params.duration} min</span>
          </div>
          <div className="param-group">
            <label>Drone Count</label>
            <input
              type="range"
              min="1"
              max="8"
              value={params.droneCount}
              onChange={(e) => setParams({ ...params, droneCount: +e.target.value })}
            />
            <span>{params.droneCount}</span>
          </div>
        </div>

        <div className="run-section glass">
          <button
            className="run-btn"
            onClick={startSimulation}
            disabled={!selectedMode || running}
          >
            <Play size={24} />
            {running ? 'Simulation Running... (2 min)' : 'Run 2 min Auto Simulation'}
          </button>
          {running && (
            <motion.div
              className="simulation-progress"
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 120, ease: 'linear' }}
            />
          )}
        </div>
      </div>
    </div>
  )
}
