import { useNavigate, Link } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import { logout } from '../api/auth';
import { useEffect, useState } from 'react';
import { getOrdenes } from '../api/ordenes';
import { getUsuarios } from '../api/usuarios';
import './Home.css'; 

function Home() {
  const { user, setUser, loading } = useUser();
  const navigate = useNavigate();
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [ordenes, setOrdenes] = useState([]);
  const [usuarios, setUsuarios] = useState([]);
  const [loadingData, setLoadingData] = useState(true);

  useEffect(() => {
    if (!loading && !user) 
      navigate('/');
  }, [loading, user, navigate]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoadingData(true);
        setOrdenes(await getOrdenes() || []);
        setUsuarios(await getUsuarios() || []);
      } catch (error) {
        console.error('Error cargando datos:', error);
      } finally {
        setLoadingData(false);
      }
    };

    if (user) 
      fetchData();
  }, [user]);

  const handleLogout = async () => {
    try {
      setIsLoggingOut(true);
      await logout();
      setUser(null);
      navigate('/');
    } catch (error) {
      console.error('Error al cerrar sesión:', error);
      alert('Error al cerrar sesión. Intenta de nuevo.');
      setIsLoggingOut(false);
    }
  };

  if (loading || loadingData) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        Cargando datos...
      </div>
    );
  }

  if (!user) 
    return null;

  return (
    <div className="home-container">
      <h1><center>¡Bienvenido, {user.nombre_completo || 'Usuario'}!</center></h1>

      <div className="home-cards">
        <Link to="/ordenes" className="home-card ordenes">
          <h2>Órdenes</h2>
          <p className="card-count">{ordenes.length}</p>
          <p>Ver todas las órdenes</p>
        </Link>

        <Link to="/usuarios" className="home-card usuarios">
          <h2>Usuarios</h2>
          <p className="card-count">{usuarios.length}</p>
          <p>Ver todos los usuarios</p>
        </Link>
      </div>

      <div style={{ textAlign: 'center' }}>
        <button onClick={handleLogout} disabled={isLoggingOut} className="home-logout-btn">
          {isLoggingOut ? 'Cerrando sesión...' : 'Cerrar sesión'}
        </button>
      </div>
    </div>
  );
}

export default Home;