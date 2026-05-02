import { FormEvent, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { useAuth } from '../contexts/AuthContext'
import LanguageToggle from '../components/LanguageToggle'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const { t } = useTranslation()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSignup, setIsSignup] = useState(false)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
  }

  const handleBack = () => {
    navigate('/')
  }

  return (
    <div className="landing">
      <div className="landing-bg">
        <div className="grid-overlay" />
      </div>

      <header className="landing-header">
        <div className="logo">🛰 AI Aerial</div>
        <LanguageToggle />
      </header>

      <div className="hero login-hero">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="glass login-card"
        >
          <h1 className="login-title">
            {isSignup ? t('create_account') || 'Create Account' : t('login_title')}
          </h1>
          <p className="login-subtitle">
            {isSignup ? t('signup_subtitle') || 'Join the aerial intelligence network' : t('login_subtitle')}
          </p>

          <form onSubmit={handleSubmit} className="login-form">
            <label className="login-label">
              <span>{t('email')}</span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="login-input"
                placeholder="pilot@aiaerial.io"
              />
            </label>

            <label className="login-label">
              <span>{t('password')}</span>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="login-input"
                placeholder="••••••••"
              />
              {isSignup && (
                <div style={{ marginTop: '0.5rem', fontSize: '0.85rem', color: 'rgba(255, 255, 255, 0.7)' }}>
                  <p style={{ marginBottom: '0.4rem', fontWeight: 600, color: 'rgba(255, 255, 255, 0.9)' }}>Password requirements:</p>
                  <div style={{ display: 'grid', gap: '0.3rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <span style={{
                        width: '16px',
                        height: '16px',
                        borderRadius: '50%',
                        background: password.length >= 8 ? '#00ff88' : 'rgba(255, 255, 255, 0.2)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '0.7rem',
                        color: '#000',
                        fontWeight: 'bold'
                      }}>
                        {password.length >= 8 ? '✓' : ''}
                      </span>
                      <span style={{ color: password.length >= 8 ? '#00ff88' : 'rgba(255, 255, 255, 0.7)' }}>
                        At least 8 characters
                      </span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <span style={{
                        width: '16px',
                        height: '16px',
                        borderRadius: '50%',
                        background: /[A-Z]/.test(password) ? '#00ff88' : 'rgba(255, 255, 255, 0.2)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '0.7rem',
                        color: '#000',
                        fontWeight: 'bold'
                      }}>
                        {/[A-Z]/.test(password) ? '✓' : ''}
                      </span>
                      <span style={{ color: /[A-Z]/.test(password) ? '#00ff88' : 'rgba(255, 255, 255, 0.7)' }}>
                        One uppercase letter
                      </span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <span style={{
                        width: '16px',
                        height: '16px',
                        borderRadius: '50%',
                        background: /[a-z]/.test(password) ? '#00ff88' : 'rgba(255, 255, 255, 0.2)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '0.7rem',
                        color: '#000',
                        fontWeight: 'bold'
                      }}>
                        {/[a-z]/.test(password) ? '✓' : ''}
                      </span>
                      <span style={{ color: /[a-z]/.test(password) ? '#00ff88' : 'rgba(255, 255, 255, 0.7)' }}>
                        One lowercase letter
                      </span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <span style={{
                        width: '16px',
                        height: '16px',
                        borderRadius: '50%',
                        background: /[0-9]/.test(password) ? '#00ff88' : 'rgba(255, 255, 255, 0.2)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '0.7rem',
                        color: '#000',
                        fontWeight: 'bold'
                      }}>
                        {/[0-9]/.test(password) ? '✓' : ''}
                      </span>
                      <span style={{ color: /[0-9]/.test(password) ? '#00ff88' : 'rgba(255, 255, 255, 0.7)' }}>
                        One number
                      </span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <span style={{
                        width: '16px',
                        height: '16px',
                        borderRadius: '50%',
                        background: /[!@#$%^&*]/.test(password) ? '#00ff88' : 'rgba(255, 255, 255, 0.2)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '0.7rem',
                        color: '#000',
                        fontWeight: 'bold'
                      }}>
                        {/[!@#$%^&*]/.test(password) ? '✓' : ''}
                      </span>
                      <span style={{ color: /[!@#$%^&*]/.test(password) ? '#00ff88' : 'rgba(255, 255, 255, 0.7)' }}>
                        One special character (!@#$%^&*)
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </label>

            {isSignup && (
              <label className="login-label">
                <span>{t('confirm_password') || 'Confirm Password'}</span>
                <input
                  type="password"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="login-input"
                  placeholder="••••••••"
                />
              </label>
            )}

            <div className="login-actions">
              {!isSignup && (
                <label className="remember-me">
                  <input type="checkbox" />
                  <span>{t('remember_me')}</span>
                </label>
              )}
            </div>

            {error ? (
              <div className="login-error" role="alert">
                {error}
              </div>
            ) : null}

            <motion.button
              type="submit"
              className="launch-btn neon-glow"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              disabled={isSubmitting || (isSignup && (password.length < 8 || !/[A-Z]/.test(password) || !/[a-z]/.test(password) || !/[0-9]/.test(password) || !/[!@#$%^&*]/.test(password) || password !== confirmPassword))}
              style={{ width: '100%', marginTop: '0.75rem', opacity: isSubmitting || (isSignup && (password.length < 8 || !/[A-Z]/.test(password) || !/[a-z]/.test(password) || !/[0-9]/.test(password) || !/[!@#$%^&*]/.test(password) || password !== confirmPassword)) ? 0.5 : 1 }}
              onClick={async () => {
                setError(null)
                setIsSubmitting(true)
                try {
                  if (isSignup) {
                    // Validate password requirements
                    if (password.length < 8) {
                      setError('Password must be at least 8 characters')
                      setIsSubmitting(false)
                      return
                    }
                    if (!/[A-Z]/.test(password)) {
                      setError('Password must contain at least one uppercase letter')
                      setIsSubmitting(false)
                      return
                    }
                    if (!/[a-z]/.test(password)) {
                      setError('Password must contain at least one lowercase letter')
                      setIsSubmitting(false)
                      return
                    }
                    if (!/[0-9]/.test(password)) {
                      setError('Password must contain at least one number')
                      setIsSubmitting(false)
                      return
                    }
                    if (!/[!@#$%^&*]/.test(password)) {
                      setError('Password must contain at least one special character (!@#$%^&*)')
                      setIsSubmitting(false)
                      return
                    }
                    if (password !== confirmPassword) {
                      setError('Passwords do not match')
                      setIsSubmitting(false)
                      return
                    }
                    const response = await fetch('/api/auth/register', {
                      method: 'POST',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify({ email, password })
                    })
                    if (!response.ok) {
                      const data = await response.json()
                      setError(data.error || 'Registration failed')
                    } else {
                      const data = await response.json()
                      localStorage.setItem('token', data.token)
                      setIsSignup(false)
                      setEmail('')
                      setPassword('')
                      setConfirmPassword('')
                      setError(null)
                    }
                  } else {
                    await login({ email, password })
                    navigate('/app')
                  }
                } catch (e) {
                  setError(e instanceof Error ? e.message : 'Operation failed')
                } finally {
                  setIsSubmitting(false)
                }
              }}
            >
              {isSubmitting ? (isSignup ? 'Creating account…' : 'Signing in…') : (isSignup ? t('create_account') || 'Create Account' : t('sign_in'))}
            </motion.button>

            <button
              type="button"
              onClick={handleBack}
              className="secondary-btn"
            >
              {t('back_to_landing')}
            </button>

            <div style={{ marginTop: '1.5rem', textAlign: 'center', borderTop: '1px solid rgba(255, 255, 255, 0.1)', paddingTop: '1rem' }}>
              <p style={{ marginBottom: '0.5rem', fontSize: '0.9rem', color: 'rgba(255, 255, 255, 0.7)' }}>
                {isSignup ? t('already_have_account') || 'Already have an account?' : t('no_account') || "Don't have an account?"}
              </p>
              <button
                type="button"
                onClick={() => {
                  setIsSignup(!isSignup)
                  setEmail('')
                  setPassword('')
                  setConfirmPassword('')
                  setError(null)
                }}
                style={{
                  background: 'linear-gradient(135deg, #00ff88 0%, #00cc88 100%)',
                  border: 'none',
                  color: '#000',
                  padding: '0.6rem 1.5rem',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontWeight: 600,
                  fontSize: '0.95rem',
                  transition: 'transform 0.2s',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
                onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
              >
                {isSignup ? t('sign_in') || 'Sign In' : t('create_account') || 'Create Account'}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  )
}

