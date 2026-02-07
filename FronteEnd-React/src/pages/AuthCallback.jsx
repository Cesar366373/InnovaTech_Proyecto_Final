import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useUser } from '../context/UserContext'
import { authenticateWithGoogle, authenticateWithMicrosoft } from '../api/auth'
import './AuthCallback.css';

function AuthCallback() {
  const [status, setStatus] = useState('Procesando autenticación...');
  const [error, setError] = useState(null);

  const navigate = useNavigate();
  
  const { setUser } = useUser();

  useEffect(() => {
    const processAuthCallback = async () => {
      try {
        const params = new URLSearchParams(window.location.search);
        const code = params.get('code');

        if (!code) {
          throw new Error('Código de autorización no encontrado');
        }

        const provider = sessionStorage.getItem('authProvider');
        
        if (!provider) {
          throw new Error('Proveedor de autenticación no encontrado');
        }

        setStatus(`Autenticando con ${provider}...`);

        let usuario;

        if (provider === 'google') {
          usuario = await authenticateWithGoogle(code);
          console.log("Usuario recibido:", usuario);
        } else if (provider === 'microsoft') {
          usuario = await authenticateWithMicrosoft(code);
          console.log("Usuario recibido:", usuario);
        }

        setUser(usuario);

        sessionStorage.removeItem('authProvider');

        setStatus('¡Autenticación exitosa! Redirigiendo...');
    
        setTimeout(() => {
          navigate('/home');
        }, 1000);

      } catch (err) {
        console.error('Error en callback:', err);
        setError(err.message);
        setStatus('Error en la autenticación');
      }
    };

    processAuthCallback();
  }, [navigate, setUser]);
  
  return (
    <div className="auth-callback-container">
      <div className="auth-callback-box">
        <h2>{status}</h2>

        {!error && <div className="auth-callback-loader"></div>}

        {error && (
          <p className="auth-callback-error">
            Error: {error}
          </p>
        )}
      </div>
    </div>
  );
};

export default AuthCallback
