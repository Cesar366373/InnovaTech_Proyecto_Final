import { useState, useEffect } from 'react';
import { getOrdenes, createOrden, updateOrden, deleteOrden } from '../api/ordenes';
import { getDetalleOrdenByOrden, createDetalleOrden, updateDetalleOrden, deleteDetalleOrden } from '../api/detalleOrden';
import { useNavigate } from 'react-router-dom';
import './Ordenes.css'

function Ordenes() {
  const navigate = useNavigate();
  const [ordenes, setOrdenes] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [ordenSeleccionada, setOrdenSeleccionada] = useState(null);
  const [detallesOrden, setDetallesOrden] = useState([]);
  const [loadingDetalles, setLoadingDetalles] = useState(false);
  const [showOrdenForm, setShowOrdenForm] = useState(false);
  const [ordenFormData, setOrdenFormData] = useState({ id_usuario: '' });
  const [showDetalleForm, setShowDetalleForm] = useState(false);
  const [detalleFormData, setDetalleFormData] = useState({ nombre_juego: '', cantidad: '', precio_unitario: '' });
  const [detalleEditId, setDetalleEditId] = useState(null);

  useEffect(() => {
    const usuarioData = 'usuario'; 

    if (!usuarioData) {
      navigate('/');
      return;
    }

    fetchOrdenes();
  }, [navigate]);

  const fetchOrdenes = async () => {
    try {
      setLoading(true);
      const response = await getOrdenes();
      setOrdenes(response || []);
      setError(null);

    } catch (error) {
      setError(error.message);
      console.error('Error al cargar órdenes:', error);

    } finally {
      setLoading(false);
    }
  };

  const handleBackToHome = () => {
    navigate('/home');
  };

  const handleOpenOrdenForm = (orden = null) => {
    
    if (orden) {
      setOrdenFormData({ id_usuario: orden.id_usuario });
    } else {
      setOrdenFormData({ id_usuario: '' });
    }

    setShowOrdenForm(true);
    setOrdenSeleccionada(orden);
  };

  const handleSubmitOrden = async () => {
    try {
      if (ordenSeleccionada) {
        const updated = await updateOrden(ordenSeleccionada.id_orden, ordenFormData);
        setOrdenes(prev => prev.map(o => o.id_orden === updated.id_orden ? updated : o));
      } else {
        const created = await createOrden(ordenFormData);
        setOrdenes(prev => [...prev, created]);
      }
      setShowOrdenForm(false);
      setOrdenFormData({ 
        id_usuario: '' 
      });
      setOrdenSeleccionada(null);

    } catch (err) {
      console.error('Error en orden:', err);
    }
  };

  const handleEliminarOrden = async (id_orden) => {
    try {
      if (!window.confirm('¿Desea eliminar esta orden?')) 
        return;

      await deleteOrden(id_orden);
      setOrdenes(prev => prev.filter(o => o.id_orden !== id_orden));

    } catch (err) {
      console.error('Error al eliminar orden:', err);
    }
  };

  const handleVerDetalle = async (orden) => {
    setOrdenSeleccionada(orden);
    setShowModal(true);
    setLoadingDetalles(true);

    try {
      const data = await getDetalleOrdenByOrden(orden.id_orden);
      setDetallesOrden(data || []);

    } catch (err) {
      console.error('Error al cargar detalles:', err);
      setDetallesOrden([]);

    } finally {
      setLoadingDetalles(false);
    }
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setOrdenSeleccionada(null);
    setDetallesOrden([]);
  };

  const handleOpenDetalleForm = (detalle = null) => {
    if (detalle) {
      setDetalleFormData({
        nombre_juego: detalle.nombre_juego,
        cantidad: detalle.cantidad,
        precio_unitario: detalle.precio_unitario
      });

      setDetalleEditId(detalle.id_detalle);

    } else {
      setDetalleFormData({ nombre_juego: '', cantidad: '', precio_unitario: '' });
      setDetalleEditId(null);
    }

    setShowDetalleForm(true);
  };

  const handleSubmitDetalle = async () => {
    try {
      const payload = {
        id_orden: ordenSeleccionada.id_orden,
        nombre_juego: detalleFormData.nombre_juego,
        cantidad: Number(detalleFormData.cantidad),
        precio_unitario: Number(detalleFormData.precio_unitario),
        subtotal: Number(detalleFormData.cantidad) * Number(detalleFormData.precio_unitario)
      };

      if (detalleEditId) {
        const updated = await updateDetalleOrden(detalleEditId, payload);
        setDetallesOrden(prev => prev.map(d => d.id_detalle === updated.id_detalle ? updated : d));
      } else {
        const created = await createDetalleOrden(payload);
        setDetallesOrden(prev => [...prev, created]);
      }

      setShowDetalleForm(false);
      setDetalleFormData({ nombre_juego: '', cantidad: '', precio_unitario: '' });
      setDetalleEditId(null);
    } catch (err) {
      console.error('Error en detalle:', err);
    }
  };

  const handleEliminarDetalle = async (id_detalle) => {
    try {
      if (!window.confirm('¿Desea eliminar este detalle?')) 
        return;

      await deleteDetalleOrden(id_detalle);
      setDetallesOrden(prev => prev.filter(d => d.id_detalle !== id_detalle));

    } catch (err) {
      console.error('Error al eliminar detalle:', err);
    }
  };

  const calculoTotalDetalles = () => {
    return detallesOrden.reduce((sum, d) => sum + parseFloat(d.subtotal || 0), 0).toFixed(2);
  };


  if (loading) 
    return <div>Cargando órdenes...</div>;

  return (
    <div className='ordenes-container'>
      <div className='ordenes-header'>
        <h1>Órdenes</h1>
        <div>
          <button onClick={handleBackToHome} className='boton-cerrar'>Volver al inicio</button>
          <button onClick={() => handleOpenOrdenForm()} className='boton-crear'>Crear Orden</button>
        </div>
      </div>

      {error && 
      <div className='ordenes-error'>Error: {error}
      </div>
      }

      <table className='ordenes-tabla'>
        <thead>
          <tr>
            <th>ID</th>
            <th>Usuario</th>
            <th>Fecha</th>
            <th>Total</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {ordenes.length === 0 ? (
            <tr><td colSpan='5'>No hay ordenes registradas</td></tr>
          ) : (
            ordenes.map(orden => (
              <tr key={orden.id_orden}>
                <td>{orden.id_orden}</td>
                <td>{orden.Usuario?.nombre_completo || 'N/A'}</td>
                <td>{new Date(orden.fecha_orden).toLocaleString()}</td>
                <td>${orden.total}</td>
                <td>
                  <button onClick={() => handleVerDetalle(orden)} className='boton-ver-detalle'>Ver Detalle</button>
                  <button onClick={() => handleOpenOrdenForm(orden)} className='boton-modificar'>Modificar</button>
                  <button onClick={() => handleEliminarOrden(orden.id_orden)} className='boton-eliminar'>Eliminar</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {showModal && ordenSeleccionada && (
        <div className='modal-overlay'>
          <div className='modal-detalle'>
            <div className='modal-header'>
              <h2>Detalles de Orden No. {ordenSeleccionada.id_orden}</h2>
              <button className='boton-cerrar' onClick={handleCloseModal} >Atras</button>
            </div>

            <div className='modal-body'>
              <button onClick={() => handleOpenDetalleForm()} className='boton-crear'>
                Agregar Producto
              </button>

              {loadingDetalles ? <p>Cargando...</p> : detallesOrden.length === 0 ? (
                <p>No hay productos en esta orden</p>
              ) : (
                <table className='detalle-table'>
                  <thead>
                    <tr>
                      <th>Producto</th>
                      <th>Cant.</th>
                      <th>Precio Unit.</th>
                      <th>Subtotal</th>
                      <th>Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {detallesOrden.map(d => (
                      <tr key={d.id_detalle}>
                        <td>{d.nombre_juego}</td>
                        <td>{d.cantidad}</td>
                        <td>${d.precio_unitario}</td>
                        <td>${d.subtotal}</td>
                        <td>
                          <button className='boton-modificar' onClick={() => handleOpenDetalleForm(d)}>Modificar</button>
                          <button className='boton-eliminar' onClick={() => handleEliminarDetalle(d.id_detalle)}>Eliminar</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr>
                      <td colSpan="3">Total:</td>
                      <td>${calculoTotalDetalles()}</td>
                    </tr>
                  </tfoot>
                </table>
              )}
            </div>
          </div>
        </div>
      )}

      {showOrdenForm && (
        <div className='modal-overlay'>
          <div className='modal-form'>
            <h3>{ordenSeleccionada ? 'Modificar Orden' : 'Crear Orden'}</h3>
            <label>ID Usuario:</label>
            <input 
              type="number"
              value={ordenFormData.id_usuario}
              onChange={e => setOrdenFormData({ ...ordenFormData, id_usuario: e.target.value })}
            />
            <div>
              <button className='boton-crear' onClick={handleSubmitOrden}>Guardar</button>
              <button className='boton-cerrar' onClick={() => setShowOrdenForm(false)}>Cancelar</button>
            </div>
          </div>
        </div>
      )}

      {showDetalleForm && (
        <div className='modal-overlay'>
          <div className='modal-form'>
            <h3>{detalleEditId ? 'Modificar Detalle' : 'Agregar Detalle'}</h3>
            <label>Producto:</label>
            <input 
              type="text"
              value={detalleFormData.nombre_juego}
              onChange={e => setDetalleFormData({ ...detalleFormData, nombre_juego: e.target.value })}
            />
            <label>Cantidad:</label>
            <input 
              type="number"
              value={detalleFormData.cantidad}
              onChange={e => setDetalleFormData({ ...detalleFormData, cantidad: e.target.value })}
            />
            <label>Precio Unitario:</label>
            <input 
              type="number"
              value={detalleFormData.precio_unitario}
              onChange={e => setDetalleFormData({ ...detalleFormData, precio_unitario: e.target.value })}
            />
            <div>
              <button className='boton-crear' onClick={handleSubmitDetalle}>Guardar</button>
              <button className='boton-cerrar' onClick={() => setShowDetalleForm(false)}>Cancelar</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default Ordenes;

