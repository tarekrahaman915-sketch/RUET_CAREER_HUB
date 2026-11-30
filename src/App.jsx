import { useEffect } from 'react'
import AppRoutes from './routes/AppRoutes.jsx'
import { ThemeProvider } from './context/ThemeContext.jsx'
import { LanguageProvider } from './context/LanguageContext.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import FloatingAIChatbot from './components/common/FloatingAIChatbot.jsx'
import api from './services/apiClient.js'
import './App.css'

export default function App() {
  useEffect(() => {
    // Silently pre-warm the Render backend on app mount to eliminate cold start latency
    api.get('/health').catch(() => {})
    // Keep backend warm every 4 minutes while user is on the site
    const keepAlive = setInterval(() => {
      api.get('/health').catch(() => {})
    }, 4 * 60 * 1000)
    return () => clearInterval(keepAlive)
  }, [])
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AuthProvider>
          <div className="app-shell">
            <AppRoutes />
            <FloatingAIChatbot />
          </div>
        </AuthProvider>
      </LanguageProvider>
    </ThemeProvider>
  )
}
