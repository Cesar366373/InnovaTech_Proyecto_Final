import React, { useState } from 'react'
import { getGoogleAuthUrl, getMicrosoftAuthUrl } from '../api/auth'
import './login.css'

function Login() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  /**
   * 
   * @param {string} provider - 'google' o 'microsoft'
   */
  const handleAuth = async (provider) => {
    try {
      setLoading(true);
      setError(null);

      let url;
      
      if (provider === 'google') {
        url = await getGoogleAuthUrl();
      }
      else if (provider === 'microsoft') {
        url = await getMicrosoftAuthUrl();
      }
      sessionStorage.setItem('authProvider', provider);
      window.location.href = url;
      
    } catch (err) {
      console.error(`Error en autenticación con ${provider}:`, err);
      setError(err.message);
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <h1>Iniciar sesión</h1>

      {error && <p className="login-error">Error: {error}</p>}

      <button 
        className="boton-google"
        onClick={() => handleAuth('google')}
        disabled={loading}
      >
        {loading ? 'Cargando...' : 'Iniciar sesión con Google'}
      </button>

      <button 
        className="boton-microsoft"
        onClick={() => handleAuth('microsoft')}
        disabled={loading}
      >
        {loading ? 'Cargando...' : 'Iniciar sesión con Microsoft'}
      </button>
    </div>
  )
}

export default Login