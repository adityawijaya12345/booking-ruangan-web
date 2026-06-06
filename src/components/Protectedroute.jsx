import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) return (
    <div style={{
      display: 'flex', justifyContent: 'center',
      alignItems: 'center', height: '100vh',
      background: '#0f0c29', color: '#6C63FF', fontSize: 18
    }}>
      Loading...
    </div>
  );

  return user ? children : <Navigate to="/login" />;
}