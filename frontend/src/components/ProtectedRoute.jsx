import { Navigate } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'

/**
 * ProtectedRoute Component - Protects routes that require authentication
 */
export default function ProtectedRoute({ children }) {
  const { token, user } = useAuthStore()

  if (!token || !user) {
    return <Navigate to="/login" replace />
  }

  return children
}
