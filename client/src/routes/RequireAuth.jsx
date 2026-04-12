import { Navigate, useLocation } from 'react-router-dom'
import { useSelector } from 'react-redux'
import Loader from '../components/Loader.jsx'

function RequireAuth({ children, role }) {
  const location = useLocation()
  const { isAuthenticated, initialized, user } = useSelector((state) => state.auth)

  if (!initialized) {
    return <Loader label="Checking access..." />
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  if (role && user?.role !== role) {
    return <Navigate to="/profile" replace />
  }

  return children
}

export default RequireAuth
