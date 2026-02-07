import { Navigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import './ProtectedRoutes.css';

/**
 * @param {Object} props 
 * @param {ReactNode} props.children 
 */
function ProtectedRoute({ children }) {
  const { user, loading } = useUser();

  if (loading) {
    return (
      <div className="protected-container">
        <h2>Verificando sesión...</h2>
        <p>Por favor espera un momento</p>
        <div className="protected-loader"></div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/" replace />;
  }

  return children;
}

export default ProtectedRoute;
