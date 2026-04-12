import { useEffect } from 'react'
import AppRoutes from './routes/AppRoutes.jsx'
import { initAnalytics } from './utils/analytics.js'
import AuthBootstrap from './components/AuthBootstrap.jsx'

function App() {
  useEffect(() => {
    initAnalytics()
  }, [])
  return (
    <AuthBootstrap>
      <AppRoutes />
    </AuthBootstrap>
  )
}

export default App
