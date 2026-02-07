const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

//Obtener detalles orden por id_orden
export const getDetalleOrdenByOrden = async (id_orden) => {
  try {
    const response = await fetch(`${API_BASE_URL}/ordenes/detalles/orden/${id_orden}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
    });

    if (!response.ok) {
      throw new Error('Error al obtener detalles de orden');
    }  

    const { data } = await response.json();  
    return data;
    
  } catch (error) {
    console.error('Error en getDetalleOrdenByOrden:', error);
    throw error;
  }
};

// Obtener detalles orden por id_detalle
export const getDetalleOrdenById = async (id_detalle) => {
  try {
    const response = await fetch(`${API_BASE_URL}/ordenes/detalles/${id_detalle}`, {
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
    console.error('Error en getDetalleOrdenById.', error);
    throw error;
  }
};

// Crear detalles de orden
export const createDetalleOrden = async (detalles) => {
  try {
    const response = await fetch(`${API_BASE_URL}/ordenes/detalles`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
      body: JSON.stringify(detalles),
    });

    if (!response.ok) {
      throw new Error('Error al crear la orden');
    }

    const data = await response.json();
    return data.data;

  } catch (error) {
    console.error('Error en createDetalleOrden.', error);
    throw error;
  }
};

// Actualizar detalles de orden 
export const updateDetalleOrden = async (id_detalle, detalles) => {
  try {  
    const response = await fetch(`${API_BASE_URL}/ordenes/detalles/${id_detalle}`, {
      method: 'PUT',
      headers: { 
        'Content-Type': 'application/json' 
      },
      credentials: 'include',
      body: JSON.stringify(detalles),
    });

    if (!response.ok) {
      throw new Error('Error al actualizar la orden');
    }

    const { data } = await response.json();
    return data;
  } catch (error) {
    console.error('Error en updateDetalleOrden.', error);
    throw error;
  }
};

  // Eliminar edtalle por ID
export const deleteDetalleOrden = async (id) => {
  try { 
    const response = await fetch(`${API_BASE_URL}/ordenes/detalles/${id}`, {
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




