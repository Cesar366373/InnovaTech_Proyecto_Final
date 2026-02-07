const API_BASE_URL = import.meta.env.VITE_API_BASE_URL

//Obtener ordenes
export const getOrdenes = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/ordenes`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
    });

    if (!response.ok) {
      throw new Error('Error al obtener ordenes');
    }  

    const { data } = await response.json();  
    return data;
    
  } catch (error) {
    console.error('Error en getOrdenes:', error);
    throw error;
  }
};

// Obtener orden por ID
export const getOrdenById = async (id_orden) => {
  try {
    const response = await fetch(`${API_BASE_URL}/ordenes/${id_orden}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
    });

    if (!response.ok) {
      throw new Error('Error al obtener orden');
    }

    const { data } = await response.json();
    return data;
  } catch (error) {
    console.error('Error en getOrdenById.', error);
    throw error;
  }
};

// Crear orden
export const createOrden = async (id_usuario) => {
  try {
    const response = await fetch(`${API_BASE_URL}/ordenes`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
      body: JSON.stringify(id_usuario),
    });

    if (!response.ok) {
      throw new Error('Error al crear la orden');
    }

    const data = await response.json();
    return data.data;

  } catch (error) {
    console.error('Error en createOrden.', error);
    throw error;
  }
};

// Actualizar orden
export const updateOrden = async (id_orden, id_usuario) => {
  try {  
    const response = await fetch(`${API_BASE_URL}/ordenes/${id_orden}`, {
      method: 'PUT',
      headers: { 
        'Content-Type': 'application/json' 
      },
      credentials: 'include',
      body: JSON.stringify(id_usuario),
    });

    if (!response.ok) {
      throw new Error('Error al actualizar la orden');
    }

    const { data } = await response.json();
    return data;
  } catch (error) {
    console.error('Error en updateOrden.', error);
    throw error;
  }
};

  // Eliminar orden
export const deleteOrden = async (id_orden) => {
  try { 
    const response = await fetch(`${API_BASE_URL}/ordenes/${id_orden}`, {
      method: 'DELETE',
      headers: { 
        'Content-Type': 'application/json' 
      },
      credentials: 'include',
    });

    if (!response.ok) {
      throw new Error('Error al eliminar la orden');
    }

    const { data } = await response.json();
    return data;

  } catch (error) {
    console.error('Error en deleteOrden.', error);
    throw error;
  }
};