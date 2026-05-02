import { motion } from 'framer-motion'
import { Brain, Route, AlertTriangle, TrendingUp } from 'lucide-react'
import './AIExplainability.css'

const decisions = [
  {
    id: 1,
    type: 'route_change',
    title: 'Why AI Changed Route',
    reason: 'Obstacle detected at coordinates (12.968, 77.591). Alternative path calculated to avoid no-fly zone and maintain mission efficiency.',
    confidence: 94,
    riskProb: 12,
    timestamp: '14:32:15',
  },
  {
    id: 2,
    type: 'alert',
    title: 'Why Alert Triggered',
    reason: 'Crowd density exceeded 85% threshold in Zone A3. Multiple heat signatures detected. Recommend rerouting or standby.',
    confidence: 89,
    riskProb: 78,
    timestamp: '14:28:42',
  },
  {
    id: 3,
    type: 'route_change',
    title: 'Battery Optimization Route',
    reason: 'Drone 2 battery at 45%. AI selected shortest return path while avoiding high-risk zones.',
    confidence: 97,
    riskProb: 5,
    timestamp: '14:25:10',
  },
]

export default function AIExplainability() {
  return (
    <div className="explainability-page">
      <div className="explainability-header">
        <h1 className="page-header">AI Decision Explainability Panel</h1>
        <p className="subtitle">Understand why the AI makes each decision — Built for transparency and trust</p>
      </div>

      <div className="decisions-list">
        {decisions.map((decision, i) => (
          <motion.div
            key={decision.id}
            className="decision-card glass"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <div className="decision-header">
              {decision.type === 'route_change' ? (
                <Route size={28} className="decision-icon" />
              ) : (
                <AlertTriangle size={28} className="decision-icon alert" />
              )}
              <div>
                <h3>{decision.title}</h3>
                <span className="timestamp">{decision.timestamp}</span>
              </div>
            </div>
            <p className="decision-reason">{decision.reason}</p>
            <div className="metrics-row">
              <div className="metric">
                <TrendingUp size={18} />
                <div>
                  <span className="metric-value">{decision.confidence}%</span>
                  <span className="metric-label">Confidence Score</span>
                </div>
              </div>
              <div className="metric">
                <Brain size={18} />
                <div>
                  <span className="metric-value">{decision.riskProb}%</span>
                  <span className="metric-label">Risk Probability</span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="explainability-cta glass">
        <Brain size={48} className="cta-icon" />
        <h3>Judges ku Romba Impress Agum 🔥</h3>
        <p>Transparent AI decisions build trust. Every route change and alert is explainable.</p>
      </div>
    </div>
  )
}
