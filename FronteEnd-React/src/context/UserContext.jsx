import { createContext, useContext, useState, useEffect } from 'react'
import { getCurrentUser } from '../api/auth'

const UserContext = createContext();

/** 
 * @param {Object} props - Las props del componente
 * @param {ReactNode} props.children - Los componentes hijos
 */
export function UserProvider({ children }) {
 
  const [user, setUser] = useState(null);
  
  const [loading, setLoading] = useState(true);
  
  
  useEffect(() => {
    const checkSession = async () => {
      try {
        const usuario = await getCurrentUser();
        
        setUser(usuario);
        
      } catch (error) {
        console.error('Error al verificar sesión:', error);
        
        setUser(null);
        
      } finally {
        setLoading(false);
      }
    };
    checkSession();
  }, []);

  const value = {
    user,      // Estado actual del usuario
    setUser,   // Función para actualizar el usuario
    loading,   // Estado de carga de la verificación
  };
  
  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
}

/**
 * @returns {Object} { user, setUser }
 */
export function useUser() {
  const context = useContext(UserContext);

  if (!context) {
    throw new Error('useUser debe usarse dentro de UserProvider');
  }
  
  return context;
}
