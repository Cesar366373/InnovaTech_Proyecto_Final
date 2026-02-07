const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const getGoogleAuthUrl = async () => {
 
  const response = await fetch(`${API_BASE_URL}/auth/google/url`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error('Error al obtener URL de Google');
  }

  const data = await response.json();

  if (!data.success || !data.data.url) {
    throw new Error('URL de Google no disponible');
  }

  return data.data.url;
};

// ============================================
// FUNCIÓN 2: Obtener URL de Microsoft
// ============================================

export const getMicrosoftAuthUrl = async () => {
  const response = await fetch(`${API_BASE_URL}/auth/microsoft/url`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error('Error al obtener URL de Microsoft');
  }

  const data = await response.json();

  if (!data.success || !data.data.url) {
    throw new Error('URL de Microsoft no disponible');
  }

  return data.data.url;
};

// ============================================
// FUNCIÓN 3: Autenticar con Google
// ============================================
  
export const authenticateWithGoogle = async (code) => {

  const response = await fetch(`${API_BASE_URL}/auth/google/authenticate`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
  
    credentials: 'include',
    body: JSON.stringify({ code }),
  });

  if (!response.ok) {
    throw new Error('Error al autenticar con Google');
  }

  const data = await response.json();
 
  if (!data.success || !data.data.usuario) {
    throw new Error(data.message || 'Error al autenticar con Google');
  }

  return data.data.usuario;
};

// ============================================
// FUNCIÓN 4: Autenticar con Microsoft
// ============================================
export const authenticateWithMicrosoft = async (code) => {
  const response = await fetch(`${API_BASE_URL}/auth/microsoft/authenticate`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    credentials: 'include',
    body: JSON.stringify({ code }),
  });

  // Verificar error ANTES de convertir a JSON
  if (!response.ok) {
    throw new Error('Error al autenticar con Microsoft');
  }

  const data = await response.json();
  
  // Validar que la autenticación fue exitosa
  if (!data.success || !data.data.usuario) {
    throw new Error(data.message || 'Error al autenticar con Microsoft');
  }
  // Retornar el usuario autenticado
  return data.data.usuario;
};

/**
 * ============================================
 * FUNCIÓN 5: CERRAR SESIÓN (LOGOUT)
 * ============================================
 
 * @returns {Promise<void>} No devuelve nada, solo confirma que se cerró sesión
 * @throws {Error} Si el backend falla al cerrar sesión
 */
export const logout = async () => {
  const response = await fetch(`${API_BASE_URL}/auth/logout`, {
    method: 'POST',
    credentials: 'include',
  });

  if (!response.ok) {
    throw new Error('Error al cerrar sesión');
  }

};

/**
 * ============================================
 * FUNCIÓN 6: OBTENER USUARIO ACTUAL (PERSISTENCIA)
 * ============================================
 * 
 * @returns {Promise<Object|null>} Usuario si hay sesión, null si no hay
 */
export const getCurrentUser = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/me`, {
      method: 'GET',
      credentials: 'include',
    });

    if (!response.ok) {
      // No hay sesión activa o hubo error
      return null;
    }

    const data = await response.json();

    if (!data.success || !data.data || !data.data.usuario) {
      return null;
    }

    return data.data.usuario;

  } catch (error) {
    console.error('Error al obtener usuario actual:', error);
    return null;
  }
};

