const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

// Obtener usuarios
export const getUsuarios = async () => {
  try {  
    const response = await fetch(`${API_BASE_URL}/usuarios`, {
      method: 'GET',
      headers: { 
        'Content-Type': 'application/json' 
      },
      credentials: 'include'
    });

    if (!response.ok) {
        throw new Error('Error al obtener usuarios');
    }

    const { data } = await response.json();
    return data;

  } catch (error) {
    console.error('Error en getUsuarios:', error);
    throw error;
  }
};

//  Obtener usuario por ID
export const getUsuarioById = async (id_usuario) => {
  try {
    const response = await fetch(`${API_BASE_URL}/usuarios/${id_usuario}`, {
      method: 'GET',
      headers: { 
        'Content-Type': 'application/json' 
      },
      credentials: 'include'
    });

    if (!response.ok) {
        throw new Error('Error al obtener el usuario');
    }

    const { data } = await response.json();
    return data;

  } catch (error) {
    console.error('Error en getUsuariosById:', error);
    throw error;
  }
};

 // Crear usuario
export const createUsuario = async (usuario) => {
  try {
    const response = await fetch(`${API_BASE_URL}/usuarios`, {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json' 
      },
      credentials: 'include',
      body: JSON.stringify(usuario)
    });

    if (!response.ok) {
        throw new Error('Error al crear el usuario');
    }

    const { data } = await response.json();
    return data;

  } catch (error) {
      console.error('Error en createUsuario:', error);
      throw error;
  }
};

 //  Actualizar usuario
export const updateUsuario = async (id_usuario, usuario) => {
  try {
    const response = await fetch(`${API_BASE_URL}/usuarios/${id_usuario}`, {
      method: 'PUT',
      headers: { 
        'Content-Type': 'application/json' 
      },
      credentials: 'include',
      body: JSON.stringify(usuario)
    });

    if (!response.ok) {
      throw new Error('Error al actualizar el usuario');
    }

    const { data } = await response.json();
    return data;

  } catch (error) {
    console.error('Error en updateUsuario:', error);
    throw error;
  }
};

// Eeliminar usuario
export const deleteUsuario = async (id_usuario) => {
  try {
    const response = await fetch(`${API_BASE_URL}/usuarios/${id_usuario}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include'
    });

    if (!response.ok) {
      throw new Error('Error al eliminar el usuario');
    }

    const { data } = await response.json();
    return data;

  } catch (error) {
    console.error('Error en deleteUsuario:', error);
    throw error;
  }
};