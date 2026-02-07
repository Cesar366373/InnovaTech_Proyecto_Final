import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getUsuarios, getUsuarioById, createUsuario, updateUsuario, deleteUsuario } from '../api/usuarios';
import './Usuarios.css'

function Usuarios() {
  const navigate = useNavigate();
  const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showUsuarioForm, setShowUsuarioForm] = useState(false);
  const [usuarioFormData, setUsuarioFormData] = useState({
    nombre_completo: '',
    correo: '',
    proveedor_login: '',
    id_microsoft: '',
    estado: 'activo'
  });
  const [usuarioSeleccionado, setUsuarioSeleccionado] = useState(null);

  useEffect(() => {
    fetchUsuarios();
  }, []);

  const fetchUsuarios = async () => {
    try {
      setLoading(true);
      const data = await getUsuarios();
      setUsuarios(data || []);
      setError(null);
    } catch (err) {
      console.error('Error al cargar usuarios:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenUsuarioForm = (usuario = null) => {

    if (usuario) {
      setUsuarioFormData({
        nombre_completo: usuario.nombre_completo,
        correo: usuario.correo,
        proveedor_login: usuario.proveedor_login || '',
        id_microsoft: usuario.id_microsoft || '',
        estado: usuario.estado
      });

      setUsuarioSeleccionado(usuario);
    } else {
      setUsuarioFormData({
        nombre_completo: '',
        correo: '',
        proveedor_login: '',
        id_microsoft: '',
        estado: 'activo'
      });
      setUsuarioSeleccionado(null);
    }
    setShowUsuarioForm(true);
  };

   const handleBackToHome = () => {
    navigate('/home');
  };

  const handleSubmitUsuario = async () => {
    try {
      if (usuarioSeleccionado) {
        const updated = await updateUsuario(usuarioSeleccionado.id_usuario, usuarioFormData);
        setUsuarios(prev => prev.map(u => u.id_usuario === updated.id_usuario ? updated : u));
      } else {
        const created = await createUsuario(usuarioFormData);
        setUsuarios(prev => [...prev, created]);
      }

      setShowUsuarioForm(false);
      setUsuarioFormData({
        nombre_completo: '',
        correo: '',
        proveedor_login: '',
        id_microsoft: '',
        estado: 'activo'
      });
      setUsuarioSeleccionado(null);
    } catch (err) {
      console.error('Error al guardar usuario:', err);
      alert('Ocurrió un error al guardar el usuario.');
    }
  };

  const handleEliminarUsuario = async (id_usuario) => {
    try {
      if (!window.confirm('¿Está seguro que desea eliminar este usuario?')) return;
      await deleteUsuario(id_usuario);
      setUsuarios(prev => prev.filter(u => u.id_usuario !== id_usuario));
    } catch (err) {
      console.error('Error al eliminar usuario:', err);
      alert('Ocurrió un error al eliminar el usuario.');
    }
  };

  if (loading) return <div>Cargando usuarios...</div>;

  return (
    <div className="usuarios-container">
      <div className="usuarios-header">
        <h1>Lista de Usuarios</h1>
        <button onClick={handleBackToHome} className='boton-cerrar'>
          Volver al inicio
        </button>
        <button className="boton-crear" onClick={() => handleOpenUsuarioForm()}>
          Agregar Nuevo Usuario
        </button>
      </div>

      {error && <div className="usuarios-error">Error: {error}</div>}

      <table className="usuarios-tabla">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre Completo</th>
            <th>Correo</th>
            <th>Estado</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {usuarios.length === 0 ? (
            <tr>
              <td colSpan="7">No hay usuarios registrados.</td>
            </tr>
          ) : (
            usuarios.map(usuario => (
              <tr key={usuario.id_usuario}>
                <td>{usuario.id_usuario}</td>
                <td>{usuario.nombre_completo}</td>
                <td>{usuario.correo}</td>
                <td>{usuario.estado ? 'Activo' : 'Inactivo'}</td>
                <td>
                  <button className="boton-modificar" onClick={() => handleOpenUsuarioForm(usuario)}>
                    Modificar
                  </button>
                  <button className="boton-eliminar" onClick={() => handleEliminarUsuario(usuario.id_usuario)}>
                    Eliminar
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {showUsuarioForm && (
        <div className="modal-overlay">
          <div className="modal-form">
            <h3>{usuarioSeleccionado ? 'Modificar Usuario' : 'Agregar Nuevo Usuario'}</h3>

            <label>Nombre Completo:</label>
            <input
              type="text"
              value={usuarioFormData.nombre_completo}
              onChange={e => setUsuarioFormData({ ...usuarioFormData, nombre_completo: e.target.value })}
            />

            <label>Correo:</label>
            <input
              type="email"
              value={usuarioFormData.correo}
              onChange={e => setUsuarioFormData({ ...usuarioFormData, correo: e.target.value })}
            />

            <label>Proveedor de Login:</label>
            <select
              value={usuarioFormData.proveedor_login}
              onChange={e => setUsuarioFormData({ ...usuarioFormData, proveedor_login: e.target.value })}
            >
              <option value="microsoft">Microsoft</option>
              <option value="google">Google</option>
            </select>

            <label>ID Microsoft:</label>
            <input
              type="text"
              value={usuarioFormData.id_microsoft}
              onChange={e => setUsuarioFormData({ ...usuarioFormData, id_microsoft: e.target.value })}
            />

            <label>Estado:</label>
            <select
              value={usuarioFormData.estado}
              onChange={e => setUsuarioFormData({ ...usuarioFormData, estado: e.target.value })}
            >
              <option value="activo">Activo</option>
              <option value="inactivo">Inactivo</option>
            </select>

            <div>
              <button className="boton-crear" onClick={handleSubmitUsuario}>Guardar</button>
              <button className="boton-cerrar" onClick={() => setShowUsuarioForm(false)}>Cancelar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Usuarios;
