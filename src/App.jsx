import { useEffect } from 'react'
import AppRoutes from './routes/AppRoutes.jsx'
import { ThemeProvider } from './context/ThemeContext.jsx'
import { LanguageProvider } from './context/LanguageContext.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import api from './services/apiClient.js'
import './App.css'

export default function App() {
  useEffect(() => {
    // Silently pre-warm the Render backend on app mount to eliminate cold start latency
    api.get('/health').catch(() => {})
  }, [])
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AuthProvider>
          <div className="app-shell">
            <AppRoutes />
          </div>
        </AuthProvider>
      </LanguageProvider>
    </ThemeProvider>
  )
}
