const jwt = require('jsonwebtoken');
const { JWT_SECRET } = require('../config/environment');
const { Usuarios } = require('../models');

const getCurrentUser = async (token) => {

  if (!token) 
    return null;

  const decoded = jwt.verify(token, JWT_SECRET);

  const user = await Usuarios.findByPk(decoded.id);

  if (!user) 
    return null;

  return {
    id: user.id_usuario,
    nombre_completo: user.nombre_completo,
    correo: user.correo,
    proveedor_login: user.proveedor_login
  };
};

module.exports = { getCurrentUser };
