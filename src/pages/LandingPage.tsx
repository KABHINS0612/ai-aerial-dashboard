import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import {
  Cpu, Users, Map, Shield, Brain, Zap, Eye, Database,
  Github, Mail
} from 'lucide-react'
import LanguageToggle from '../components/LanguageToggle'
import './LandingPage.css'

const features = [
  { icon: Cpu, label: 'AI', desc: 'Intelligent autonomous systems' },
  { icon: Users, label: 'Swarm', desc: 'Multi-drone coordination' },
  { icon: Map, label: 'Disaster Mapping', desc: 'Real-time crisis response' },
  { icon: Shield, label: 'Security', desc: 'Surveillance & threat detection' },
]

const techStack = [
  { icon: Brain, name: 'AI' },
  { icon: Zap, name: 'Machine Learning' },
  { icon: Eye, name: 'Computer Vision' },
  { icon: Database, name: 'Real-Time Data Processing' },
]

export default function LandingPage() {
  const navigate = useNavigate()
  const { t } = useTranslation()

  const handleLaunch = () => {
    navigate('/login')
  }

  return (
    <div className="landing">
      <div className="landing-bg">
        <div className="grid-overlay" />
        <div className="drone-particles">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="particle"
              animate={{
                y: [0, -20, 0],
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: i * 0.5,
              }}
            />
          ))}
        </div>
      </div>

      <header className="landing-header">
        <div className="logo">🛰 AI Aerial</div>
        <LanguageToggle />
      </header>

      <section className="hero">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {t('hero_title')}
        </motion.h1>
        <motion.p
          className="tagline"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {t('hero_tagline')}
        </motion.p>
        <motion.button
          className="launch-btn neon-glow"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleLaunch}
        >
          {t('sign_in')}
        </motion.button>
      </section>

      <section className="about glass">
        <h2>{t('about_title')}</h2>
        <p className="about-intro">
          Our AI-powered aerial intelligence platform combines cutting-edge machine learning
          with real-time swarm coordination to revolutionize disaster response, security
          surveillance, and autonomous mapping.
        </p>
        <div className="features-grid">
          {features.map(({ icon: Icon, label, desc }, i) => (
            <motion.div
              key={label}
              className="feature-card glass"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
            >
              <Icon size={32} className="feature-icon" />
              <h3>{label}</h3>
              <p>{desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="simulation-preview glass">
        <h2>Live Simulation Preview</h2>
        <div className="mini-map">
          <div className="map-placeholder">
            <div className="map-grid" />
            <div className="heatmap-overlay" />
            <motion.div
              className="drone-marker"
              animate={{ x: [0, 100, 0], y: [0, 50, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            />
          </div>
        </div>
      </section>

      <section className="tech-stack glass">
        <h2>Technology Stack</h2>
        <div className="tech-grid">
          {techStack.map(({ icon: Icon, name }) => (
            <div key={name} className="tech-item glass">
              <Icon size={28} />
              <span>{name}</span>
            </div>
          ))}
        </div>
      </section>

      <footer className="landing-footer glass">
        <div className="footer-content">
          <div className="footer-section">
            <h4>Team</h4>
            <p>AI Aerial Intelligence Team</p>
          </div>
          <div className="footer-section">
            <h4>Contact</h4>
            <a href="mailto:contact@aiaerial.io"><Mail size={16} /> contact@aiaerial.io</a>
          </div>
          <div className="footer-section">
            <h4>GitHub</h4>
            <a href="https://github.com" target="_blank" rel="noreferrer">
              <Github size={16} /> Repository
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
