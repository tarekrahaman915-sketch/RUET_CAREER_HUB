import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Input from '../../components/ui/Input.jsx'
import Button from '../../components/ui/Button.jsx'
import { useLanguage } from '../../context/LanguageContext.jsx'
import api from '../../services/apiClient.js'
import { useAuth, DASHBOARD_BY_ROLE } from '../../context/AuthContext.jsx'

const DEMO = [
  { label: 'Student', email: 'rafi.student@ruet.ac.bd', password: 'demo12345' },
  { label: 'Student (EEE)', email: 'nusrat.student@ruet.ac.bd', password: 'demo12345' },
  { label: 'Alumni', email: 'sadia.alumni@ruet.ac.bd', password: 'demo12345' },
  { label: 'Faculty', email: 'karim.faculty@ruet.ac.bd', password: 'demo12345' },
  { label: 'Recruiter', email: 'hr@nextwave.example', password: 'demo12345' },
  { label: 'Admin', email: 'admin@ruet.ac.bd', password: 'admin12345' },
]

export default function Login() {
  const navigate = useNavigate()
  const { t } = useLanguage()
  const { signIn } = useAuth()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [elapsed, setElapsed] = useState(0)

  // Timer while loading to inform user of Render wake-up progress
  useEffect(() => {
    let interval = null
    if (loading) {
      setElapsed(0)
      interval = setInterval(() => setElapsed((s) => s + 1), 1000)
    } else {
      setElapsed(0)
    }
    return () => clearInterval(interval)
  }, [loading])

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const onSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const { token, user } = await api.post('/auth/login', form)
      await signIn(token, user)
      navigate(DASHBOARD_BY_ROLE[user.role] || '/')
    } catch (err) {
      setError(err.message || 'Something went wrong.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="auth-shell">
      <div className="auth-card">
        <h2>{t('auth_signInTitle')}</h2>
        <p className="auth-sub">{t('auth_signInSub')}</p>
        <form className="auth-form" onSubmit={onSubmit}>
          <Input
            label={t('auth_email')}
            type="email"
            name="email"
            value={form.email}
            onChange={onChange}
            placeholder="you@ruet.ac.bd"
            required
          />
          <Input
            label={t('auth_password')}
            type="password"
            name="password"
            value={form.password}
            onChange={onChange}
            placeholder="••••••••"
            required
          />
          <div style={{ textAlign: 'right', marginTop: -8 }}>
            <Link to="/forgot-password" style={{ fontSize: 12.5, color: 'var(--signal)' }}>
              {t('auth_forgotPassword')}
            </Link>
          </div>
          {error && <p style={{ color: 'var(--danger)', fontSize: 13 }}>{error}</p>}
          <Button type="submit" variant="primary" block disabled={loading}>
            {loading ? `Signing in… (${elapsed}s)` : t('auth_signInBtn')}
          </Button>
          {loading && (
            <div style={{ marginTop: 12, textAlign: 'center', background: 'rgba(59,130,246,0.08)', border: '1px solid var(--line)', borderRadius: 'var(--radius)', padding: '10px 14px' }}>
              <p style={{ color: 'var(--signal)', fontSize: 13, margin: '0 0 4px', fontWeight: 600 }}>Connecting to server... ({elapsed}s)</p>
              <p style={{ color: 'var(--text-faint)', fontSize: 11.5, margin: 0, lineHeight: 1.4 }}>
                {elapsed > 8 ? 'Render free cloud instance is waking up (~30s). Please hold on...' : 'Authenticating your credentials...'}
              </p>
            </div>
          )}
        </form>

        <div className="demo-box" style={{ marginTop: 20 }}>
          <h4 style={{ fontSize: 12, color: 'var(--text-mute)', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 8 }}>
            Quick Demo Logins (Click to autofill)
          </h4>
          <div className="demo-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6 }}>
            {DEMO.map((d) => (
              <button
                key={d.email}
                type="button"
                onClick={() => setForm({ email: d.email, password: d.password })}
                style={{
                  padding: '6px 10px',
                  fontSize: 12,
                  background: 'var(--panel-2)',
                  border: '1px solid var(--line)',
                  borderRadius: 'var(--radius)',
                  color: 'var(--text)',
                  cursor: 'pointer',
                  textAlign: 'center',
                }}
              >
                {d.label}
              </button>
            ))}
          </div>
        </div>
        <div className="auth-foot">
          {t('auth_newHere')} <Link to="/register">{t('auth_createProfileLink')}</Link>
        </div>
      </div>
    </main>
  )
}
