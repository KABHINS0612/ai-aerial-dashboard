import { useState } from 'react'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell
} from 'recharts'
import { Download, Calendar } from 'lucide-react'
import './Analytics.css'

const crowdData = [
  { time: '06:00', density: 12 }, { time: '08:00', density: 45 },
  { time: '10:00', density: 78 }, { time: '12:00', density: 92 },
  { time: '14:00', density: 65 }, { time: '16:00', density: 88 },
  { time: '18:00', density: 95 },
]

const threatData = [
  { day: 'Mon', score: 25 }, { day: 'Tue', score: 35 },
  { day: 'Wed', score: 45 }, { day: 'Thu', score: 30 },
  { day: 'Fri', score: 55 }, { day: 'Sat', score: 70 },
  { day: 'Sun', score: 40 },
]

const batteryData = [
  { drone: 'D1', usage: 65 }, { drone: 'D2', usage: 45 },
  { drone: 'D3', usage: 80 }, { drone: 'D4', usage: 30 },
]

const performanceData = [
  { name: 'Success', value: 85, color: '#00ff88' },
  { name: 'Partial', value: 10, color: '#ffd000' },
  { name: 'Failed', value: 5, color: '#ff3366' },
]

export default function Analytics() {
  const [dateRange, setDateRange] = useState('7d')

  return (
    <div className="analytics-page">
      <div className="analytics-header">
        <h1 className="page-header">Analytics & Data Visualization</h1>
        <div className="analytics-actions">
          <select className="date-filter glass" value={dateRange} onChange={(e) => setDateRange(e.target.value)}>
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
          </select>
          <button className="download-btn glass">
            <Download size={18} />
            Download Report (PDF)
          </button>
        </div>
      </div>

      <div className="charts-grid">
        <div className="chart-card glass">
          <h3>Crowd Density Graph</h3>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={crowdData}>
                <defs>
                  <linearGradient id="crowdGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#00d4ff" stopOpacity={0.4}/>
                    <stop offset="100%" stopColor="#00d4ff" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,212,255,0.2)" />
                <XAxis dataKey="time" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip contentStyle={{ background: '#12121a', border: '1px solid #00d4ff' }} />
                <Area type="monotone" dataKey="density" stroke="#00d4ff" fillOpacity={1} fill="url(#crowdGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="chart-card glass">
          <h3>Threat Prediction Score</h3>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={threatData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,212,255,0.2)" />
                <XAxis dataKey="day" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip contentStyle={{ background: '#12121a', border: '1px solid #00d4ff' }} />
                <Line type="monotone" dataKey="score" stroke="#ff3366" strokeWidth={2} dot={{ fill: '#ff3366' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="chart-card glass">
          <h3>Battery Usage</h3>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={batteryData} layout="vertical" margin={{ left: 30 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,212,255,0.2)" />
                <XAxis type="number" stroke="#94a3b8" />
                <YAxis dataKey="drone" type="category" stroke="#94a3b8" width={40} />
                <Tooltip contentStyle={{ background: '#12121a', border: '1px solid #00d4ff' }} />
                <Bar dataKey="usage" fill="#00d4ff" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="chart-card glass">
          <h3>Mission Performance Score</h3>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={performanceData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={2}
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value}%`}
                >
                  {performanceData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: '#12121a', border: '1px solid #00d4ff' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  )
}
